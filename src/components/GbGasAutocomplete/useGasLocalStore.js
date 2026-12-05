import { ref } from "vue"

const storeCache = new Map()

const mergeUniqueList = (source = [], append = []) => {
  return [...new Set([...(source || []), ...append])]
}

const createEmptyStore = () => ({
  gasType: [],
  mixture: [],
  gasMixtureMap: {},
})

const loadStoreData = storageKey => {
  try {
    const raw = localStorage.getItem(storageKey)
    const data = JSON.parse(raw || "{}")
    return {
      gasType: Array.isArray(data.gasType) ? data.gasType : [],
      mixture: Array.isArray(data.mixture) ? data.mixture : [],
      gasMixtureMap:
        data.gasMixtureMap && typeof data.gasMixtureMap === "object"
          ? data.gasMixtureMap
          : {},
    }
  } catch {
    return createEmptyStore()
  }
}

const saveStoreData = (storageKey, data) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data))
  } catch (error) {
    console.error(`Failed to save gas options (${storageKey})`, error)
  }
}

export function useGasLocalStore(storageKey) {
  if (!storageKey) {
    throw new Error("useGasLocalStore requires storageKey")
  }

  if (storeCache.has(storageKey)) {
    return storeCache.get(storageKey)
  }

  const data = ref(loadStoreData(storageKey))

  const persist = () => {
    saveStoreData(storageKey, data.value)
  }

  const remember = (gasType, mixture) => {
    const gas = String(gasType ?? "").trim()
    const mix = String(mixture ?? "").trim()
    let changed = false

    if (gas) {
      const nextGasType = mergeUniqueList(data.value.gasType, [gas])
      if (nextGasType.length !== data.value.gasType.length) {
        data.value.gasType = nextGasType
        changed = true
      }
    }

    if (mix) {
      const nextMixture = mergeUniqueList(data.value.mixture, [mix])
      if (nextMixture.length !== data.value.mixture.length) {
        data.value.mixture = nextMixture
        changed = true
      }
    }

    if (gas && mix) {
      const currentList = data.value.gasMixtureMap[gas] || []
      const nextList = mergeUniqueList(currentList, [mix])
      if (nextList.length !== currentList.length) {
        data.value.gasMixtureMap = {
          ...data.value.gasMixtureMap,
          [gas]: nextList,
        }
        changed = true
      }
    }

    if (changed) {
      persist()
    }
  }

  const getGasOptions = () => data.value.gasType

  const getMixtureOptions = parentGas => {
    const normalizedGas = String(parentGas ?? "").trim()
    if (!normalizedGas) return data.value.mixture
    return data.value.gasMixtureMap[normalizedGas] || []
  }

  const removeGas = gasType => {
    const gas = String(gasType ?? "").trim()
    if (!gas) return false

    const nextMap = { ...data.value.gasMixtureMap }
    delete nextMap[gas]

    data.value = {
      ...data.value,
      gasType: data.value.gasType.filter(item => item !== gas),
      gasMixtureMap: nextMap,
    }
    persist()
    return true
  }

  const removeMixture = mixture => {
    const mix = String(mixture ?? "").trim()
    if (!mix) return false

    const nextMap = { ...data.value.gasMixtureMap }
    Object.keys(nextMap).forEach(key => {
      nextMap[key] = nextMap[key].filter(item => item !== mix)
      if (!nextMap[key].length) {
        delete nextMap[key]
      }
    })

    data.value = {
      ...data.value,
      mixture: data.value.mixture.filter(item => item !== mix),
      gasMixtureMap: nextMap,
    }
    persist()
    return true
  }

  const store = {
    data,
    remember,
    getGasOptions,
    getMixtureOptions,
    removeGas,
    removeMixture,
  }

  storeCache.set(storageKey, store)
  return store
}

/** 表单加载/保存时写入本地记忆 */
export function rememberGbGasPair(storageKey, gasType, mixture) {
  if (!storageKey) return
  const store = useGasLocalStore(storageKey)
  store.remember(gasType, mixture)
}

/** 批量写入多个气体字段 */
export function rememberGbGasFields(formValue, fieldConfigs = []) {
  fieldConfigs.forEach(({ storageKey, gasField, mixtureField }) => {
    rememberGbGasPair(
      storageKey,
      formValue?.[gasField],
      formValue?.[mixtureField],
    )
  })
}

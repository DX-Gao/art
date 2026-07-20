<template>

    <el-dialog v-model="visible" title="规则参数" width="37%" @close="handleCloseDialog" style="background-color: #1d1e1f"

        destroy-on-close>

        <div class="content">

            <el-form :model="form" ref="formRef" :inline="true" class="user-search-form" label-position="top">

                <template v-for="(item, index) in form.paramList" :key="index">
                    <div style="width: 100%;">
                        <el-form-item v-if="form.paramList.length > 1" label=" ">

                            <el-button type="danger" link @click="removeParam(index)">删除</el-button>

                        </el-form-item>
                    </div>

                    <el-form-item label="焊材牌号" :prop="'paramList.' + index + '.weldMaterialGrade'"

                        :rules="fieldRules.weldMaterialGrade">

                        <el-input v-model="item.weldMaterialGrade" placeholder="请输入焊材牌号" clearable style="width: 180px" />

                    </el-form-item>

                    <el-form-item label="规格" :prop="'paramList.' + index + '.specs'" :rules="fieldRules.specs">

                        <el-input v-model="item.specs" placeholder="请输入规格" clearable style="width: 180px" />

                    </el-form-item>

                    <el-form-item label="定额" :prop="'paramList.' + index + '.quota'" :rules="fieldRules.quota">

                        <el-input v-model="item.quota" placeholder="请输入定额" clearable style="width: 180px" />

                    </el-form-item>

                    <el-form-item label="电流范围" :prop="'paramList.' + index + '.current'" :rules="fieldRules.current">

                        <el-input v-model="item.current" placeholder="请输入电流范围" clearable style="width: 180px" />

                    </el-form-item>

                    <el-form-item label="电压范围" :prop="'paramList.' + index + '.voltage'" :rules="fieldRules.voltage">

                        <el-input v-model="item.voltage" placeholder="请输入电压范围" clearable style="width: 180px" />

                    </el-form-item>

                    <el-form-item label="焊接速度值" :prop="'paramList.' + index + '.weldingSpeedValue'"

                        :rules="fieldRules.weldingSpeedValue">

                        <el-input v-model="item.weldingSpeedValue" placeholder="请输入焊接速度值" clearable style="width: 180px" />

                    </el-form-item>

                    

                </template>

                <el-form-item label=" ">

                    <el-button type="primary" link @click="addParam">+ 添加规则参数</el-button>

                </el-form-item>

            </el-form>

        </div>

        <template #footer>

            <div class="dialog-footer">

                <el-button @click="handleCloseDialog">取消</el-button>

                <el-button type="primary" @click="confirm">确认</el-button>

            </div>

        </template>

    </el-dialog>

</template>



<script setup>

import { ref, defineEmits } from "vue";



const emit = defineEmits(['updateParameter'])

const visible = ref(false);

const { proxy } = getCurrentInstance();

const formRef = ref(null);



const createEmptyParam = () => ({

    weldMaterialGrade: '',

    specs: '',

    quota: '',

    current: '',

    voltage: '',

    weldingSpeedValue: '',

});



const form = ref({

    paramList: [createEmptyParam()],

});



const fieldRules = {

    weldMaterialGrade: [

        { required: true, message: "请输入焊材信息", trigger: "blur" },

    ],

    specs: [

        { required: true, message: "请输入规格", trigger: "blur" },

    ],

    quota: [

        { required: true, message: "请输入定额", trigger: "blur" },

    ],

    current: [

        { required: true, message: "请输入电流范围", trigger: "blur" },

    ],

    voltage: [

        { required: true, message: "请输入电压范围", trigger: "blur" },

    ],

    weldingSpeedValue: [

        { required: true, message: "请输入焊接速度值", trigger: "blur" },

    ],

};



const open = (row) => {

    parseWeldData(row);

    visible.value = true;

};



const addParam = () => {

    form.value.paramList.push(createEmptyParam());

};



const removeParam = (index) => {

    if (form.value.paramList.length <= 1) return;

    form.value.paramList.splice(index, 1);

};



const handleCloseDialog = () => {

    form.value = { paramList: [createEmptyParam()] };

    visible.value = false;

};



const formatParamBlock = (item) => {

    return (

        "焊材:" + item.weldMaterialGrade + "," + item.specs +

        ",定额:" + item.quota +

        ";参数:电流" + item.current + ";电压:" + item.voltage +

        ";焊接速度:" + item.weldingSpeedValue

    );

};



const confirm = () => {

    proxy.$refs.formRef.validate(valid => {

        if (valid) {

            const textName = form.value.paramList.map(formatParamBlock).join(";");

            emit('updateParameter', textName);

            visible.value = false;

        }

    });

};



const parseSingleBlock = (str) => {

    const item = createEmptyParam();

    if (!str) return item;



    const normalized = str.replace(/焊材：/g, "焊材:").replace(/定额：/g, "定额:");

    const leftPart = normalized.split(";参数:")[0];

    const paramPart = normalized.split(";参数:")[1] || "";



    const weldMatch = leftPart.match(/焊材:(.+?),定额:(.+)/);

    if (weldMatch) {

        item.weldMaterialGrade = weldMatch[1].split(",")[0] || "";

        item.specs = weldMatch[1].split(",").slice(1).join(",") || "";

        item.quota = weldMatch[2] || "";

    }



    if (paramPart) {

        const currentMatch = paramPart.match(/电流([\d\->=<cm/min]+)/);

        const voltageMatch = paramPart.match(/电压:([\d\->=<cm/min]+)/);

        const speedMatch = paramPart.match(/焊接速度:([\d\->=<cm/min]+)/);



        item.current = currentMatch ? currentMatch[1] : "";

        item.voltage = voltageMatch ? voltageMatch[1] : "";

        item.weldingSpeedValue = speedMatch ? speedMatch[1] : "";

    }



    return item;

};



const parseWeldData = (str) => {

    if (!str) {

        form.value.paramList = [createEmptyParam()];

        return;

    }



    const normalized = str.replace(/焊材：/g, "焊材:").replace(/定额：/g, "定额:");

    const blocks = normalized.split(/;(?=焊材:)/).filter(Boolean);

    form.value.paramList = blocks.length

        ? blocks.map(parseSingleBlock)

        : [createEmptyParam()];

};



defineExpose({

    open

});

</script>



<style lang="scss" scoped>

.content {

    overflow: auto;

    padding: 8px 0;

    max-height: 480px;

}



.search {

    display: flex;

    align-items: center;

    margin-bottom: 12px;

}



.search-input {

    width: 235px;

    margin-right: 8px;



    :deep(.el-input__wrapper) {

        background-color: #ccd4db;

        border: none;

        border-radius: 8px;

        box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,

            2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;

        padding: 0 12px;

        height: 36px;

    }



    :deep(.el-input__inner) {

        color: #333333;

        height: 36px;

        font-size: 14px;



        &::placeholder {

            color: rgba(0, 0, 0, 0.4);

        }

    }



    :deep(.search-icon) {

        color: rgba(0, 0, 0, 0.5);

    }

}



.btn-style {

    background-color: #3f444d !important;

    border-color: transparent !important;

    color: #ffffff !important;

    border-radius: 8px !important;

    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,

        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),

        2px 2px 4px 0px rgba(0, 0, 0, 0.75) !important;

    padding: 6px 20px !important;

    height: 36px !important;

    line-height: 1 !important;

    cursor: pointer;

}



:deep(.btn-style:hover) {

    background-color: #4a4f59 !important;

    color: #fff !important;

}



.order_cont {

    display: flex;

    justify-content: space-between;

    margin-top: 10px;

    width: 100%;

}



.order_left {

    width: 25%;

    max-height: 400px;

    overflow: auto;

    color: #fff;



    .empty-tip {

        color: #999;

        font-size: 12px;

        text-align: center;

        padding: 20px 0;

        user-select: none;

    }

}



.order_rightc {

    width: 74%;

    max-height: 400px;

    overflow: auto;

    display: flex;

    flex-wrap: wrap;

    color: #fff;



    .empty-tip {

        color: #999;

        font-size: 12px;

        text-align: center;

        padding: 20px 0;

        user-select: none;

        width: 100%;

    }



    .empty-placeholder {

        width: 125px;

        height: 42px;

        margin-right: 20px;

        margin-bottom: 10px;

        pointer-events: none;

    }

}



.order_rightc_item,

.order_lselect {

    margin-right: 20px;

    padding: 10px 20px;

    border: 1px solid #ffffff;

    color: #ffffff;

    border-radius: 10px;

    margin-bottom: 10px;

    cursor: pointer;

    width: 125px;

    overflow: hidden;

    white-space: nowrap;

    text-overflow: ellipsis;

    transition: all 0.2s ease;

    user-select: none;



    &.hover-item {

        background-color: rgba(255, 255, 255, 0.1);

        border-color: #409eff;

    }

}



:deep(.order_left::-webkit-scrollbar),

:deep(.order_rightc::-webkit-scrollbar) {

    width: 6px;

    height: 6px;

}



:deep(.order_left::-webkit-scrollbar-thumb),

:deep(.order_rightc::-webkit-scrollbar-thumb) {

    background-color: #444;

    border-radius: 3px;

}



:deep(.order_left::-webkit-scrollbar-track),

:deep(.order_rightc::-webkit-scrollbar-track) {

    background-color: #2c2d2e;

}

</style>


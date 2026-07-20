import request from "@/utils/request"

let mock = false

// get node list
export function batchQuery(params) {
  return request({
    url: "/project/unified/batchQuery",
    method: "get",
    params,
    mock,
  })
}


export function getMczb(params) {
  return request({
    url: "/project/unified/getMczb",
    method: "get",
    params,
    mock,
  })
}
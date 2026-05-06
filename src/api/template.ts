import { http } from '@/utils'

export const templateAPIPrefix = '/template'

export const getTemplate = async <T = { code: number; message: string }>(
  data
): Promise<T> => http.request(templateAPIPrefix, { params: data })

export const createTemplate = async data =>
  http.request(templateAPIPrefix, {
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    data
  })

export const updateTemplate = async data =>
  http.request(templateAPIPrefix, {
    method: 'put',
    headers: { 'Content-Type': 'application/json' },
    data
  })

export const partialUpdateTemplate = async data =>
  http.request(templateAPIPrefix, {
    method: 'patch',
    headers: { 'Content-Type': 'application/json' },
    data
  })

export const deleteTemplate = async (id: string) =>
  http.request(`${templateAPIPrefix}/${id}`, { method: 'delete' })

export const getMock = async <
  T = { code: number; data: string }
>(): Promise<T> => {
  console.log(http)
  return http.request(`${templateAPIPrefix}/mock`)
}

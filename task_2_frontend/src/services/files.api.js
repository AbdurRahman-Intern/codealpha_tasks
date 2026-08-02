import axiosClient from "./axiosClient";
import { ENDPOINTS } from "../constants/api";

export const getFiles = (params) => axiosClient.get(ENDPOINTS.files.list, { params }).then((res) => res.data);

export const uploadFile = (formData, onUploadProgress) =>
  axiosClient
    .post(ENDPOINTS.files.upload, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress,
    })
    .then((res) => res.data);

export const downloadFile = (fileId) =>
  axiosClient.get(ENDPOINTS.files.download(fileId), { responseType: "blob" }).then((res) => res.data);

export const deleteFile = (fileId) => axiosClient.delete(ENDPOINTS.files.delete(fileId)).then((res) => res.data);

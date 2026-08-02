import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getFiles, uploadFile, deleteFile } from "../services/files.api";

const KEY = ["files"];

export const useFilesQuery = (params) => useQuery({ queryKey: [...KEY, params], queryFn: () => getFiles(params) });

export const useUploadFileMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ formData, onUploadProgress }) => uploadFile(formData, onUploadProgress),
    onSuccess: () => {
      toast.success("File uploaded");
      queryClient.invalidateQueries({ queryKey: KEY });
    },
    onError: () => toast.error("Upload failed"),
  });
};

export const useDeleteFileMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFile,
    onSuccess: () => {
      toast.success("File deleted");
      queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
};

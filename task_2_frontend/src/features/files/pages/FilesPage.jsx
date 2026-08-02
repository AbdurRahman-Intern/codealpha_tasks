import { useCallback, useRef, useState } from "react";
import { UploadCloud, FileText, Download, Trash2, File as FileIcon } from "lucide-react";
import Header from "../../../components/layout/Header";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/ui/EmptyState";
import SearchBox from "../../../components/ui/SearchBox";
import { Skeleton } from "../../../components/ui/Loader";
import { useFilesQuery, useUploadFileMutation, useDeleteFileMutation } from "../../../hooks/useFiles";
import { useDebounce } from "../../../hooks/useDebounce";

function formatBytes(bytes = 0) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** i).toFixed(1)} ${units[i]}`;
}

export default function FilesPage() {
  const [search, setSearch] = useState("");
  const [progress, setProgress] = useState(null);
  const debouncedSearch = useDebounce(search);
  const inputRef = useRef(null);

  const { data, isLoading } = useFilesQuery({ search: debouncedSearch });
  const uploadFileMutation = useUploadFileMutation();
  const deleteFileMutation = useDeleteFileMutation();

  const handleFiles = useCallback(
    (fileList) => {
      Array.from(fileList).forEach((file) => {
        const formData = new FormData();
        formData.append("file", file);
        uploadFileMutation.mutate({
          formData,
          onUploadProgress: (evt) => setProgress(Math.round((evt.loaded / evt.total) * 100)),
        }, {
          onSettled: () => setProgress(null),
        });
      });
    },
    [uploadFileMutation]
  );

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <Header
        title="Files"
        subtitle="Share and access files across your meetings."
        actionLabel="Upload file"
        actionIcon={<UploadCloud className="h-4 w-4" />}
        onAction={() => inputRef.current?.click()}
      />

      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="mb-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-10 text-center transition-colors hover:border-brand-400"
      >
        <UploadCloud className="mb-3 h-8 w-8 text-brand-500" />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Drag & drop files here</p>
        <p className="text-xs text-slate-500">or click "Upload file" above</p>
        {progress !== null && (
          <div className="mt-4 h-2 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-full bg-brand-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>

      <div className="mb-4">
        <SearchBox value={search} onChange={setSearch} placeholder="Search files..." />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : data?.results?.length ? (
        <div className="space-y-2">
          {data.results.map((file) => (
            <div key={file.id} className="card flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                  {file.type === "pdf" ? (
                    <FileText className="h-5 w-5 text-rose-500" />
                  ) : (
                    <FileIcon className="h-5 w-5 text-slate-500" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{file.name}</p>
                  <p className="text-xs text-slate-500">
                    {formatBytes(file.size)} · {file.uploadedAt}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" aria-label="Download">
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Delete"
                  onClick={() => deleteFileMutation.mutate(file.id)}
                >
                  <Trash2 className="h-4 w-4 text-rose-500" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon={FileIcon} title="No files yet" description="Uploaded and shared files will appear here." />
      )}
    </div>
  );
}

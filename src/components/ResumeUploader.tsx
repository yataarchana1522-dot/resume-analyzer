import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { FileUp, FileText, Trash2, AlertCircle, CheckCircle } from "lucide-react";

interface ResumeUploaderProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
}

export default function ResumeUploader({ selectedFile, onFileSelect }: ResumeUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (file: File) => {
    setErrorMessage(null);
    const maxSizeBytes = 10 * 1024 * 1024; // 10MB
    const allowedExtensions = [".pdf", ".docx", ".doc", ".txt"];
    const ext = "." + file.name.split(".").pop()?.toLowerCase();

    if (!allowedExtensions.includes(ext)) {
      setErrorMessage("Unsupported file type. Please upload a PDF, DOCX, or TXT file.");
      onFileSelect(null);
      return;
    }

    if (file.size > maxSizeBytes) {
      setErrorMessage("File is too large. Maximum size allowed is 10MB.");
      onFileSelect(null);
      return;
    }

    onFileSelect(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearFile = () => {
    onFileSelect(null);
    setErrorMessage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="w-full flex flex-col gap-2.5" id="resume-uploader-container">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold tracking-tight text-gray-800 flex items-center gap-1.5">
          <FileText size={16} className="text-pink-500" />
          Upload Resume <span className="text-gray-400 font-normal text-xs">(PDF, DOCX, or TXT)</span>
        </label>
        {selectedFile && (
          <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <CheckCircle size={10} className="fill-emerald-500 text-white" /> Ready
          </span>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx,.doc,.txt"
        className="hidden"
        id="resume-file-input"
      />

      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileInput}
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 cursor-pointer transition-all duration-200 ${
            isDragging
              ? "border-pink-500 bg-pink-50/50 scale-[0.99] shadow-inner"
              : "border-gray-200 bg-white hover:border-pink-400 hover:bg-pink-50/10"
          }`}
          id="upload-dropzone"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-500 mb-4 transition border border-pink-100/50">
            <FileUp size={22} className="stroke-[2.2px]" />
          </div>
          <p className="text-sm font-bold text-gray-800">Drag & drop your resume file here</p>
          <p className="text-xs text-gray-400 mt-1">or <span className="text-pink-500 font-semibold hover:underline">browse your files</span></p>
          <p className="text-[10px] text-gray-400 mt-4">Supports PDF, DOCX, DOC, or TXT up to 10MB</p>
        </div>
      ) : (
        <div 
          className="flex items-center justify-between p-4 bg-white border border-gray-150 rounded-2xl shadow-sm hover:border-pink-300 transition duration-200"
          id="uploaded-file-card"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-500 border border-pink-100/30">
              <FileText size={20} />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-gray-900 truncate max-w-[180px] sm:max-w-[320px]" title={selectedFile.name}>
                {selectedFile.name}
              </p>
              <p className="text-xs font-mono text-gray-400 mt-0.5">{formatFileSize(selectedFile.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={clearFile}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 active:scale-95 transition"
            title="Remove file"
            id="remove-resume-button"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}

      {errorMessage && (
        <div 
          className="flex items-start gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-medium"
          id="upload-error-banner"
        >
          <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}

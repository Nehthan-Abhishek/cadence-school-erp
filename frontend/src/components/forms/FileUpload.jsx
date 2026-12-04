import { UploadCloud } from "lucide-react";

function FileUpload({ label }) {
  return (
    <div className="space-y-2">

      <label className="text-sm font-medium text-slate-300">
        {label}
      </label>

      <label
        className="
          flex
          h-40
          cursor-pointer
          flex-col
          items-center
          justify-center
          rounded-2xl
          border-2
          border-dashed
          border-[#2A2E36]
          bg-[#181B20]
          transition-all
          duration-300
          hover:border-[#D4A017]
          hover:bg-[#1C2026]
        "
      >

        <UploadCloud
          size={42}
          className="mb-4 text-[#D4A017]"
        />

        <p className="font-medium">
          Upload School Logo
        </p>

        <p className="mt-1 text-sm text-slate-500">
          PNG • JPG • SVG
        </p>

        <input
          type="file"
          className="hidden"
        />

      </label>

    </div>
  );
}

export default FileUpload;
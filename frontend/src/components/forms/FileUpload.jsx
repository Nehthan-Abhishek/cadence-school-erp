function FileUpload({ label }) {
  return (
    <div>
      <label className="mb-2 block text-sm text-slate-300">
        {label}
      </label>

      <input
        type="file"
        accept="image/*"
        className="
          w-full
          rounded-xl
          border
          border-slate-700
          bg-slate-900
          p-3
          text-slate-300
        "
      />
    </div>
  );
}

export default FileUpload;
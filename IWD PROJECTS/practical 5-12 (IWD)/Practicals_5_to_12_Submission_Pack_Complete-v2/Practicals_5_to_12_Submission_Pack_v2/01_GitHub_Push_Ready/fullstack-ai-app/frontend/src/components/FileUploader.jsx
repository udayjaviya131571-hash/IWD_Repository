export default function FileUploader({ previewUrl, fileName, onFileSelect }) {
  function handleChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }

  return (
    <div className="uploader-box">
      <label className="upload-label">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          hidden
        />
        <span>{fileName ? `Selected: ${fileName}` : 'Click to select an image (JPEG, PNG, WEBP — max 5 MB)'}</span>
      </label>

      {previewUrl && (
        <div className="preview-wrap">
          <img src={previewUrl} alt="Upload preview" className="preview-img" />
        </div>
      )}
    </div>
  );
}

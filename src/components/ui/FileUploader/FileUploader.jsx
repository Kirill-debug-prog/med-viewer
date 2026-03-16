export default function FileUploader({ onFiles }) {
    return (
        <div style={{ padding: 8 }}>
            <input
                type="file"
                accept=".dcm,image/*"
                multiple
                onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                        onFiles(Array.from(e.target.files));
                    }
                }}
            />
        </div>
    );
}
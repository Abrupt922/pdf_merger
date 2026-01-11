import { useState, useCallback } from 'react'
import { mergePdfs } from '../services/pdfService'

export default function MergePdf(){
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = useCallback((incomingFiles) => {
    const pdfs = Array.from(incomingFiles).filter(f => f.type === 'application/pdf')
    if (!pdfs.length) return
    // append keeping order and avoiding duplicates by name+size
    setFiles(prev => {
      const existingKeys = new Set(prev.map(f => f.name + f.size))
      return [...prev, ...pdfs.filter(f => !existingKeys.has(f.name + f.size))]
    })
  }, [])

  function onDrop(e){
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer?.files) handleFiles(e.dataTransfer.files)
  }

  function onFileChange(e){
    handleFiles(e.target.files)
    e.target.value = '' // reset input so same files can be reselected
  }

  function removeFile(index){
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  async function handleMerge(){
    if (!files.length) return alert('Please select PDF files to merge')
    setLoading(true)
    try {
      const mergedBlob = await mergePdfs(files)
      const url = URL.createObjectURL(mergedBlob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'merged.pdf'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch (err){
      console.error(err)
      alert('Failed to merge PDFs: ' + (err.message || err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page" style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div className="merge-card card text-center" onDrop={onDrop} onDragOver={e => {e.preventDefault(); setDragOver(true)}} onDragLeave={() => setDragOver(false)} style={{maxWidth:720,width:'100%'}}>
        <h2 className="mb-3">Merge PDFs</h2>

        <div className={`drop-area ${dragOver ? 'dragover' : ''}`}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2">
            <path d="M12 3v9" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 7l4-4 4 4" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 15v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p className="mb-1"><strong>Drag & drop PDF files here</strong></p>
          <p className="text-muted small">or</p>

          <div>
            <label className="btn btn-secondary btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-upload me-1" viewBox="0 0 16 16">
                <path d="M.5 9.9a.5.5 0 0 1 .5-.4H3v4.5A1.5 1.5 0 0 0 4.5 15h7A1.5 1.5 0 0 0 13 13.9V9.5h2a.5.5 0 0 1 .5.4v.6a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-.6z"/>
                <path d="M7.646 1.646a.5.5 0 0 1 .708 0L10.5 4.793 9.793 5.5 8 3.707V9.5a.5.5 0 0 1-1 0V3.707L5.207 5.5 4.5 4.793 7.646 1.646z"/>
              </svg>
              Select files
              <input type="file" accept="application/pdf" multiple onChange={onFileChange} style={{display:'none'}} />
            </label>
          </div>
        </div>

        <div style={{marginTop:16}}>
          {files.length === 0 ? (
            <p className="text-muted">No PDFs selected</p>
          ) : (
            <ul className="list-group file-list">
              {files.map((f, i) => (
                <li key={i} className="list-group-item d-flex justify-content-between align-items-center file-item">
                  <div>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="me-2 file-icon">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#4b5563" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M14 2v6h6" stroke="#4b5563" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <strong>{f.name}</strong>
                    <div className="small text-muted">{Math.round(f.size/1024)} KB</div>
                  </div>

                  <div>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => removeFile(i)} aria-label={`Remove ${f.name}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 5h4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-7z"/>
                        <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9.5A1.5 1.5 0 0 1 11.5 15h-7A1.5 1.5 0 0 1 3 13.5V4H2.5a1 1 0 0 1-1-1V2.5A.5.5 0 0 1 2 2h3.5a.5.5 0 0 1 .5.5V3h4v-.5a.5.5 0 0 1 .5-.5H14a.5.5 0 0 1 .5.5V3z"/>
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="merge-actions mt-3 d-flex justify-content-center align-items-center gap-2">
          <button className="btn btn-primary" onClick={handleMerge} disabled={loading || !files.length}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Merging...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-folder-symlink me-1" viewBox="0 0 16 16">
                  <path d="M9.828 4a.5.5 0 0 1 .354.146l.646.647A.5.5 0 0 0 11 5h3v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.828z"/>
                  <path d="M6.5 9.5a.5.5 0 0 1 .5-.5h2.793L8.646 8.146a.5.5 0 0 1 .708-.708l2 2a.498.498 0 0 1 0 .708l-2 2a.5.5 0 1 1-.708-.708L9.793 10H7a.5.5 0 0 1-.5-.5z"/>
                </svg>
                Merge & Download
              </>
            )}
          </button>
          <button className="btn btn-outline-secondary" onClick={() => setFiles([])} disabled={!files.length || loading}>Clear</button>
        </div>

      </div>
    </main>
  )
}

import { useState, useRef, useEffect, useCallback } from "react";
import { DISEASE_INFO, DISCLAIMER, answerQuestion, SUGGESTED_QUESTIONS } from "./diseaseInfo";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const LOW_CONFIDENCE_THRESHOLD = 0.35;

function ConfidenceBar({ value }) {
  const pct = Math.round(value * 100);
  return (
    <div className="conf-bar-track">
      <div className="conf-bar-fill" style={{ width: `${pct}%` }} />
      <span className="conf-bar-label">{pct}%</span>
    </div>
  );
}

function BackendStatus({ status }) {
  if (status === "checking") {
    return <div className="status-pill status-checking">Checking backend…</div>;
  }
  if (status === "online") {
    return <div className="status-pill status-online">Backend connected</div>;
  }
  return (
    <div className="status-pill status-offline">
      Backend not reachable — run <code>uvicorn app:app --reload</code> inside{" "}
      <code>backend/</code>, then reload this page.
    </div>
  );
}

export default function App() {
  const [backendStatus, setBackendStatus] = useState("checking");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [qaHistory, setQaHistory] = useState([]);
  const [qaInput, setQaInput] = useState("");
  const fileInputRef = useRef(null);

  const checkBackend = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/`, { method: "GET" });
      if (res.ok) {
        setBackendStatus("online");
      } else {
        setBackendStatus("offline");
      }
    } catch {
      setBackendStatus("offline");
    }
  }, []);

  useEffect(() => {
    checkBackend();
  }, [checkBackend]);

  function handleFile(selected) {
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setResult(null);
    setErrorMsg(null);
    setQaHistory([]);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setErrorMsg(null);
    setResult(null);
    setQaHistory([]);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.error) {
        setErrorMsg(data.error);
        if (data.quality) {
          setResult({ qualityOnly: data.quality });
        }
      } else {
        setResult(data);
      }
    } catch (err) {
      setErrorMsg(
        "Couldn't reach the backend. Make sure it's running (uvicorn app:app --reload) and try again."
      );
    } finally {
      setLoading(false);
      checkBackend();
    }
  }

  function askQuestion(question) {
    if (!question.trim() || !result || !result.predicted_disease) return;
    const answer = answerQuestion(result.predicted_disease, question);
    setQaHistory((prev) => [...prev, { question, answer }]);
    setQaInput("");
  }

  const isLowConfidence =
    result && result.predicted_disease && result.confidence < LOW_CONFIDENCE_THRESHOLD;

  return (
    <div className="app">
      <header className="topbar">
        <div className="wordmark">
          SKINSENSE <span className="tag">Image Processing + AI</span>
        </div>
        <BackendStatus status={backendStatus} />
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="eyebrow">Upload &amp; analyze</div>
          <h1>Upload a skin image, get an explained result.</h1>
          <p className="subhead">{DISCLAIMER}</p>

          <div
            className={`dropzone ${dragging ? "drag" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            {previewUrl ? (
              <img src={previewUrl} alt="preview" className="preview-img" />
            ) : (
              <>
                <div className="dz-title">Drop an image, or click to choose one</div>
                <div className="dz-sub">JPG or PNG — processed locally by your backend</div>
              </>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>

          <div className="action-row">
            <button className="btn solid" onClick={analyze} disabled={!file || loading}>
              {loading ? "Analyzing…" : "Analyze image"}
            </button>
            {file && (
              <button
                className="btn ghost"
                onClick={() => {
                  setFile(null);
                  setPreviewUrl(null);
                  setResult(null);
                  setErrorMsg(null);
                }}
              >
                Clear
              </button>
            )}
          </div>

          {errorMsg && <div className="error-box">{errorMsg}</div>}

          {result?.qualityOnly && (
            <div className="quality-box">
              <div className="qbox-title">Image quality issue</div>
              <ul>
                {result.qualityOnly.issues.map((issue, i) => (
                  <li key={i}>{issue}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {result && result.predicted_disease && (
          <section className="results">
            <div className="section-head">
              <div className="section-num">Result</div>
              <h2>
                {isLowConfidence
                  ? "No strong match to a known category"
                  : result.predicted_disease}
              </h2>
            </div>

            {isLowConfidence ? (
              <div className="low-conf-box">
                <p>
                  The model's top guess was <b>{result.predicted_disease}</b> but at only{" "}
                  {Math.round(result.confidence * 100)}% confidence — too low to report as a
                  finding. This usually means either the skin looks healthy, or the condition
                  falls outside the 19 categories this model was trained on.
                </p>
                <ConfidenceBar value={result.confidence} />
              </div>
            ) : (
              <ConfidenceBar value={result.confidence} />
            )}

            {result.top_3_predictions && (
              <div className="top3">
                <div className="top3-label">Top 3 predictions</div>
                {result.top_3_predictions.map((p, i) => (
                  <div className="top3-row" key={i}>
                    <span className="top3-name">{p.disease}</span>
                    <span className="top3-val">{Math.round(p.confidence * 100)}%</span>
                  </div>
                ))}
              </div>
            )}

            {result.explainability?.image && (
              <div className="panel-block">
                <div className="panel-block-label">
                  Why the model thinks this{" "}
                  <span className="method-tag">
                    {result.explainability.method === "gradcam" ? "Grad-CAM" : "saliency map"}
                  </span>
                </div>
                <img
                  src={result.explainability.image}
                  alt="explainability heatmap"
                  className="heatmap-img"
                />
              </div>
            )}

            {result.image_processing && (
              <div className="diagnostics">
                <div className="diag-cell">
                  <div className="diag-k">Skin coverage</div>
                  <div className="diag-v">
                    {result.image_processing.skin_coverage_percent}%
                  </div>
                </div>
                <div className="diag-cell">
                  <div className="diag-k">Texture entropy</div>
                  <div className="diag-v">
                    {result.image_processing.texture?.texture_entropy ?? "—"}
                  </div>
                </div>
                <div className="diag-cell">
                  <div className="diag-k">Blur score</div>
                  <div className="diag-v">
                    {result.image_processing.quality?.blur_score ?? "—"}
                  </div>
                </div>
                <div className="diag-cell">
                  <div className="diag-k">Processed in</div>
                  <div className="diag-v">{result.processing_time_ms} ms</div>
                </div>
              </div>
            )}

            {!isLowConfidence && DISEASE_INFO[result.predicted_disease] && (
              <div className="qa-section">
                <div className="section-head">
                  <div className="section-num">Ask about this result</div>
                  <h2>Questions &amp; answers</h2>
                </div>

                <div className="suggested-q">
                  {SUGGESTED_QUESTIONS.map((q, i) => (
                    <button key={i} className="chip" onClick={() => askQuestion(q)}>
                      {q}
                    </button>
                  ))}
                </div>

                <div className="qa-log">
                  {qaHistory.map((entry, i) => (
                    <div className="qa-entry" key={i}>
                      <div className="qa-q">{entry.question}</div>
                      <div className="qa-a">{entry.answer}</div>
                    </div>
                  ))}
                </div>

                <div className="qa-input-row">
                  <input
                    type="text"
                    placeholder="Ask a question about this condition…"
                    value={qaInput}
                    onChange={(e) => setQaInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") askQuestion(qaInput);
                    }}
                  />
                  <button className="btn solid" onClick={() => askQuestion(qaInput)}>
                    Ask
                  </button>
                </div>
                <p className="qa-disclaimer">{DISCLAIMER}</p>
              </div>
            )}
          </section>
        )}

        <section className="novelty" id="novelty">
          <div className="section-head">
            <div className="section-num">About this system</div>
            <h2>What makes this more than a bare classifier</h2>
          </div>
          <div className="novelty-grid">
            <div className="nov-card">
              <div className="nk">Hybrid pipeline</div>
              <h3>Classical CV front end, CNN back end</h3>
              <p>
                RGB→YCbCr color-space transform, skin segmentation, and LBP texture features run
                before the image ever reaches the model — not a bare resize-and-predict call.
              </p>
            </div>
            <div className="nov-card">
              <div className="nk">Quality-gated</div>
              <h3>Rejects bad input before predicting</h3>
              <p>
                Blurry, too-dark, or too-small uploads are flagged before wasting a prediction on
                unusable data.
              </p>
            </div>
            <div className="nov-card">
              <div className="nk">Explainable by design</div>
              <h3>Grad-CAM with automatic fallback</h3>
              <p>
                True Grad-CAM when the deployed model's graph structure allows it, gradient
                saliency mapping when it doesn't — explainability never silently disappears.
              </p>
            </div>
            <div className="nov-card">
              <div className="nk">Built to extend</div>
              <h3>Same pipeline, new domains</h3>
              <p>
                The identical segmentation + texture + classification approach is being extended
                to crop disease detection (Dragon Fruit, Ridge Gourd) — one pipeline, two
                real-world problems.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <div className="foot-row">
          <div className="fw">SKINSENSE</div>
          <div className="foot-meta">Local demo — backend at {API_URL}</div>
        </div>
      </footer>
    </div>
  );
}

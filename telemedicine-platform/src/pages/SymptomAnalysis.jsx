import { useState } from 'react';
import { aiAPI } from '../services/api';
import { toast } from 'react-toastify';

const SymptomAnalysis = () => {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await aiAPI.analyzeSymptoms(symptoms);
      setPredictions(response.data.data);
    } catch (error) {
      toast.error('Failed to analyze symptoms');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="symptom-analysis">
      <h1 className="mb-4">Symptom Analysis</h1>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Enter Your Symptoms</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="symptoms" className="form-label">
                    Describe your symptoms
                  </label>
                  <textarea
                    className="form-control"
                    id="symptoms"
                    rows="5"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Example: I have a fever, headache, and sore throat..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Analyzing...' : 'Analyze Symptoms'}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          {predictions && (
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Analysis Results</h5>
                <div className="list-group">
                  <div className="list-group-item list-group-item-action">
                      <div className="d-flex w-100 justify-content-between">
                      <h6 className="mb-1">Diagnosis: {predictions.diagnosis}</h6>
                        <small className="text-muted">
                        Confidence: {predictions.confidence}
                        </small>
                      </div>
                    <p className="mb-1 text-muted">
                      Severity: {predictions.severity}
                    </p>
                      <p className="mb-1 text-muted">
                        This is a preliminary analysis. Please consult with a
                        healthcare professional for proper diagnosis and
                        treatment.
                      </p>
                    <h6 className="mt-3">Suggestions:</h6>
                    <ul>
                      {predictions.suggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                      ))}
                    </ul>
                    </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomAnalysis; 
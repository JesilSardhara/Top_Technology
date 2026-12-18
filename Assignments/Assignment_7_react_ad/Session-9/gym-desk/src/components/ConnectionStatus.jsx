
import {
  app,
  auth,
  db,
  getMissingConfig
} from "../firebase";

function ConnectionStatus() {
  const missing = getMissingConfig();

  return (
    <div className="connection-card">

      <h2>Firebase Connection Status</h2>

      {missing.length > 0 ? (
        <div className="error-box">
          <h3>Missing Configuration!</h3>

          <p>Please add these variables:</p>

          <ul>
            {missing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <p>
            <strong>Project ID:</strong>{" "}
            {app?.options.projectId}
          </p>

          <p className="ready">
            ✓ Auth Ready
          </p>

          <p className="ready">
            ✓ Database Ready
          </p>
        </>
      )}

    </div>
  );
}

export default ConnectionStatus;

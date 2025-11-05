// src/components/MyRemoteComponent.jsx

const MyRemoteComponent = ({ mvcData }) => {
  return (
    <div style={{ padding: "20px", border: "2px solid blue" }}>
      <h3>Mock MFE</h3>
      <p>
        This is a mock MFE component to be embedded into the main Dell Web App{" "}
        <strong>{mvcData}</strong>
      </p>
    </div>
  );
};

export default MyRemoteComponent;

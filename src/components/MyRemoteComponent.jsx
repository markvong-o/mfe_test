// src/components/MyRemoteComponent.jsx

const MyRemoteComponent = ({ mvcData }) => {
  return (
    <div style={{ padding: "20px", border: "2px solid blue" }}>
      <h3>A Remote React Component</h3>
      <p>
        Data passed from MVC: <strong>{mvcData}</strong>
      </p>
    </div>
  );
};

export default MyRemoteComponent;

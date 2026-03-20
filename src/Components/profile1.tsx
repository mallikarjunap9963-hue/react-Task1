import"../App.css"
type ProfileProps = {
  name: string;
  role: string;
};

const TypeScript = ({ name, role }: ProfileProps) => {
  return (
    <div className="card">
        <h1>question=5</h1>
      <h2 className="name">Name: {name}</h2>
      <h3 className="role">Role: {role}</h3>
     
   </div>
  );
};

export default TypeScript;
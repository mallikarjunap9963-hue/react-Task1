import "../App.css"
const ProfileCard = (props: any) => {
  return (
    <div className="card">
       <h1>question=4</h1>
      <h2 className="name">Name: {props.name}</h2>
      <h3 className="role">Role: {props.role}</h3>
      <h3 className="task">Task:{props.task}</h3>
   </div>
  );
};

export default ProfileCard;
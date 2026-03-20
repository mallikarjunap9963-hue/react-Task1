interface User{
  name:string;
  age:number;
}


const User = () => {
  const user:User={
    name:"mallkikarjuna",
    age:25,

  }

  return (
   <>
   <h1>question 2</h1>
   <h3>welcome {user.name}</h3>
   <h4>my age is {user.age}</h4>


   </>
  )
}

export default User


const Login = () => {
      const username:string="Mallikarjuna";
      const age:number=22;
      const  isLoggedIn:boolean=true;


  return (
    <>
    <h1>question 1</h1>
    {isLoggedIn?( 
      <h3>welcome you {username},and my age is{age}</h3>
       ):(
        <h3>please login</h3>
       )
    
    
    }




    </>
    
  )
}

export default Login
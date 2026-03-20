import UserStatus from "./Components/Login"
import Timer from "./Components/Timer"
import UserDetails from "./Components/User"
import ProfileCard from "./Components/Profile"
import  TypeScript from "./Components/profile1";
import Parent from "./Components/parent";
import ProductCard from "./Components/Product"

export const App = () => {
  return (
    <>
    <UserStatus />
    <UserDetails/>
    <Timer/>
    <ProfileCard name="Mallikarjun" role="Developer" task ="react "/>
    <TypeScript name="mallikarjuna" role="developer"/>
    <Parent/>
    <ProductCard title="Laptop" price={50000} inStock={true} />
      <ProductCard title="Mobile" price={20000} inStock={false} />
   
    </>
  )
}

export default App
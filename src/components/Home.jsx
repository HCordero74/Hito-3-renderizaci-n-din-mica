import { pizzas } from "../Datos/pizzas.js";
import CardPizza from "./CardPizza";



const Home = () => {
  return (
    <div className="container">
      <div className="row gx-4 gy-4 p-2">
        {pizzas.map((pizza) => (
          <div className="col-md-4" key={pizza.id}>
            <CardPizza
              name={pizza.name}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;


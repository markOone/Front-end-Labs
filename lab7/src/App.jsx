import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";
import "./App.css";

const goods = [
  { id: 1, name: "Яблуко", price: 15, image: "https://placehold.co/200x200?text=Apple" },
  { id: 2, name: "Груша", price: 20, image: "https://placehold.co/200x200?text=Pear" },
  { id: 3, name: "Виноград", price: 25, image: "https://placehold.co/200x200?text=Grape" },
  { id: 4, name: "Персик", price: 18, image: "https://placehold.co/200x200?text=Peach" },
  { id: 5, name: "Банан", price: 22, image: "https://placehold.co/200x200?text=Banana" },
  { id: 6, name: "Апельсин", price: 30, image: "https://placehold.co/200x200?text=Orange" },
];

function App() {
  return (
    <div>
      <Header />
      <Content />
      <Image />

      <h2>Галерея товарів</h2>
      <div className="gallery">
        {goods.map((item) => (
          <GoodsCard
            key={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
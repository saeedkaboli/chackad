import Nav from "./Components/Nav";
import Header from "./Components/Header";
import MySlider from "./Components/Slider";
import Footer from "./Components/Footer";

export default function App() {
    return (
        <div id="App" className="w-full h-screen md:h-auto bg-[url(../public/Img/1.png)]  bg-cover">
            <Nav />
            <Header />
            {/* The Slider */}
            <section className="w-full py-5 ">
                <MySlider />
            </section>
            <Footer />
        </div>
    )
}
















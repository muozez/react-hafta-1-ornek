import './App.css'
import Header from './components/Header'
import FoodCard from './components/FoodCard'

function App() {

  const foodList = [
    {
      id: 1,
      ad: "Adana Kebap",
      aciklama: "Dünyanın en iyi acılı adana kebabı",
      fiyat: 220,
      resim: "https://imgrosetta.mynet.com.tr/file/21486494/21486494-860x480.jpg"
    },
    {
      id: 2,
      ad: "Mantı",
      aciklama: "El açması, bol sarımsaklı yoğurtlu Kayseri mantısı.",
      fiyat: 180,
      resim: "https://www.shopsa.com.tr/news/mant.jpg"
    },
    {
      id: 3,
      ad: "Lahmacun",
      aciklama: "Taş fırında, bol yeşillik ile servis edilir.",
      fiyat: 60,
      resim: "https://i.nefisyemektarifleri.com/2020/07/24/ev-lahmacunu-nasil-yapilir-9.jpg"
    },
    {
      id: 4,
      ad: "Mercimek Çorbası",
      aciklama: "Kıvamında, tereyağlı sos ile.",
      fiyat: 50,
      resim: "https://www.trakyagezi.com/wp-content/uploads/2016/05/Mercimek%C3%87orbas%C4%B1.jpg"
    }
  ]

  return (
    <>
      <Header />
      <div className='menu-div'>
        {foodList.map((food)=>(
          <FoodCard
            key={food.id}
            ad={food.ad}
            aciklama={food.aciklama}
            fiyat={food.fiyat}
            resim={food.resim}
          ></FoodCard>
        ))}
      </div>
    </>
  )
}

export default App

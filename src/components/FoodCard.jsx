const FoodCard = ({ ad, aciklama, fiyat, resim}) => {
  return (
    <div className="card">
        <img src={resim} alt={ad} className="card-image"></img>
        <div className="card-content">
            <h3>{ad}</h3>
            <p>{aciklama}</p>
            <p className="price">{fiyat} TL</p>
        </div>
    </div>
  )
}

export default FoodCard
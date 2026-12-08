
import "./Card.css";

const cardData = [
  {
    id: 1,
    title: "Creative Design",
    description: "Discover creative ideas and beautiful designs.",
    icon: "🎨"
  },
  {
    id: 2,
    title: "Technology",
    description: "Explore modern technology and innovation.",
    icon: "💻"
  },
  {
    id: 3,
    title: "Development",
    description: "Build amazing projects with modern tools.",
    icon: "🚀"
  },
  {
    id: 4,
    title: "Photography",
    description: "Explore the world through beautiful images.",
    icon: "📸"
  },
  {
    id: 5,
    title: "Business",
    description: "Discover new opportunities and ideas.",
    icon: "📈"
  },
  {
    id: 6,
    title: "Learning",
    description: "Learn new skills and grow every day.",
    icon: "📚"
  }
];

function Card() {
  return (
    <div className="card-page">
      <div className="card-header">
        <h1>Explore Our Collection</h1>
        <p>Discover something interesting in every category.</p>
      </div>

      <div className="cards-grid">
        {cardData.map((card) => (
          <div className="custom-card" key={card.id}>
            <div className="card-icon">{card.icon}</div>

            <h2>{card.title}</h2>

            <p>{card.description}</p>

            <button type="button" className="card-btn">
              Explore More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;

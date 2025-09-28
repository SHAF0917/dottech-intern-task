export default function ProductCard({ product, small }) {
  return (
    <div className={`card border rounded-lg shadow-sm p-2 flex flex-col items-center bg-white min-h-[260px] max-w-xs mx-auto${small ? ' card-small' : ''}`}>
      <img
        src={product.image}
        alt={product.title}
        className={small ? "card-img-small mb-2" : "h-36 w-28 object-contain mb-2"}
      />
      <h3 className="text-xs font-medium text-center line-clamp-2 mb-1">{product.title}</h3>
      <p className="font-bold text-green-600">LKR{product.price}</p>
    </div>
  );
}
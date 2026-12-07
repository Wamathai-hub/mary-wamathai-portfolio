export default function Head({ title, sub }) {
  return <div className="sh"><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
}

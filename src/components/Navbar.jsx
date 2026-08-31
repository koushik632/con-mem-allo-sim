export default function Navbar() {
  const links = [
    ["Simulator", "simulator"],
    ["Compare", "compare"],
    ["Algorithms", "algorithms"],
    ["C Programs", "c-programs"],
    ["About", "about"]
  ];

  return (
    <nav className="navbar">
      <a className="brand" href="#home">CMA<span>Lab</span></a>
      <div className="nav-links">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </div>
    </nav>
  );
}

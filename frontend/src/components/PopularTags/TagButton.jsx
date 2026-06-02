function TagButton({ tagsList }) {
  return tagsList.slice(0, 50).map((name) => (
    <button className="tag-pill tag-default" key={name}>
      {name}
    </button>
  ));
}

export default TagButton;

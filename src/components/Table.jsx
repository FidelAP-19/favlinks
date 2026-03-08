function TableHeader() {
  return (
    <thead>
      <tr>
        <th>Name</th>
        <th>URL</th>
        <th>Remove</th>
      </tr>
    </thead>
  );
}


const TableBody = (props) => {

  const rows = props.linkData.map((row, index) => {
    return (
      <tr key={index}>
        <td>{row.name}</td>
        <td>
          <a href={row.URL} target="_blank" rel="noreferrer">
            {row.URL}
          </a>
        </td>
        <td>
          <button className="delete-btn" onClick={() => props.removeLink(index)}>
            Delete
          </button>
        </td>
      </tr>
    );
  });
  return <tbody>{rows}</tbody>;
};

function Table(props) {
  return (
    <table className="links-table">
      <TableHeader />
      <TableBody linkData={props.linkData} removeLink={props.removeLink} />
    </table>
  );
}

export default Table;
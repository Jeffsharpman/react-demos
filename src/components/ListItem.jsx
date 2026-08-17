import React from 'react'

const ListItem = ({children}) => {
  return (
    <li className="rounded-xl border border-border bg-muted/40 p-3 transition-colors hover:bg-muted/70">
      {children}
    </li>
  );
};

export default ListItem
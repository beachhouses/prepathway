import { Card } from './Card';

const books = [
  { judul: 'Refactoring UI', author: 'Nayla'},
  { judul: 'The Pragmatic Programmer', author: 'Nayla'},
  { judul: 'Clean Code', author: 'Nayla'},
  { judul: 'Design Patterns', author: 'Nayla'},
];
function Library() {
  return (
    <div>
      <Card />
    </div>
  );
}

export default Library;
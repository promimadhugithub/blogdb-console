const line = '-'.repeat(60);

function fmt(date) {
  return date ? new Date(date).toLocaleString() : '-';
}

function header(title) {
  console.log(`\n${'='.repeat(60)}\n  ${title}\n${'='.repeat(60)}`);
}

// Simple padded text table: columns = [{ key, label }], rows = array of objects.
function renderTable(columns, rows) {
  const cell = (v) => String(v ?? '').replace(/\s+/g, ' ');
  const widths = columns.map((c) =>
    Math.min(40, Math.max(c.label.length, ...rows.map((r) => cell(r[c.key]).length)))
  );
  const clip = (text, w) => (text.length > w ? `${text.slice(0, w - 3)}...` : text.padEnd(w));
  const sep = `+-${widths.map((w) => '-'.repeat(w)).join('-+-')}-+`;
  const row = (vals) => `| ${vals.map((v, i) => clip(cell(v), widths[i])).join(' | ')} |`;
  console.log(sep);
  console.log(row(columns.map((c) => c.label)));
  console.log(sep);
  rows.forEach((r) => console.log(row(columns.map((c) => r[c.key]))));
  console.log(sep);
}

// Prints a list of blogs. showAuthor=true adds the author's name (reader/admin views).
function printBlogList(blogs, { showAuthor = false } = {}) {
  if (!blogs.length) {
    console.log('No blogs are found');
    return;
  }
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'blogTitle', label: 'Title' },
    { key: 'category', label: 'Category' },
  ];
  if (showAuthor) columns.push({ key: 'author', label: 'Author' });
  columns.push({ key: 'created', label: 'Created' });
  renderTable(
    columns,
    blogs.map((b) => ({ ...b, author: `${b.firstname} ${b.lastname}`, created: fmt(b.createAt) }))
  );
}

function printBlogDetail(b) {
  console.log(`\n${line}`);
  console.log(`ID       : ${b.id}`);
  console.log(`Title    : ${b.blogTitle}`);
  console.log(`Category : ${b.category}`);
  if (b.firstname) console.log(`Author   : ${b.firstname} ${b.lastname}`);
  console.log(`Created  : ${fmt(b.createAt)}`);
  console.log(`Updated  : ${fmt(b.updateAt)}`);
  console.log(line);
  console.log(b.blog);
  console.log(`${line}\n`);
}

function printUserList(users) {
  if (!users.length) {
    console.log('No users are found');
    return;
  }
  renderTable(
    [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role' },
      { key: 'active', label: 'isActive' },
      { key: 'created', label: 'Created' },
    ],
    users.map((u) => ({
      ...u,
      name: `${u.firstname} ${u.lastname}`,
      active: Boolean(u.isActive),
      created: fmt(u.createAt),
    }))
  );
}

module.exports = { header, printBlogList, printBlogDetail, printUserList };

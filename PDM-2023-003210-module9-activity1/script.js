async function fetchBook() {
    let response = await fetch('books.json');
    let data = await response.json();
    console.log(data);
}

fetchBook();

data.forEach(book => {
    let btitle = book.title;
    let bauthor = book.author.name;
    let bpubliser = book.publisher.name;
    let bpubloc = book.publisher.location;
    let byear = book.year;
    let bpages = book.details.pages;
    let bisbn = book.details.isbn;
    let bonline = book.availability.online;
    let blibrary = book.availability.library;

    let container = document.querySelector('.book_container');
    let bookDiv = document.createElement('div');
    bookDiv.classList.add('book_card');

    bookDiv.innerHTML = `
        <h2>${btitle}</h2>
        <p><strong>Author:</strong> ${bauthor}</p>
        <p><strong>Publisher:</strong> ${bpubliser}, ${bpubloc}</p>
        <p><strong>Year:</strong> ${byear}</p>
        <p><strong>Pages:</strong> ${bpages}</p>
        <p><strong>ISBN:</strong> ${bisbn}</p>
        <p><strong>Available Online:</strong> ${bonline ? 'Yes' : 'No'}</p>
        <p><strong>Available in Library:</strong> ${blibrary ? 'Yes' : 'No'}</p>
    `;

    container.appendChild(bookDiv);
});
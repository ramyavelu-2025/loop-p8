const borrowedBooks = [
      { title: "1984", author: "George Orwell", dueDate: "2025-09-20", returned: false },
      { title: "Sapiens", author: "Yuval Noah Harari", dueDate: "2025-09-25", returned: true },
      { title: "Dune", author: "Frank Herbert", dueDate: "2025-09-15", returned: false },
      { title: "The Hobbit", author: "J.R.R. Tolkien", dueDate: "2025-09-10", returned: false }
    ];

    const categories = ["Fiction", "Non-fiction", "Sci-Fi", "Fantasy"];
    const maxBooksAllowed = 3;
    let report = '';
    let borrowedCount = 0;

    // 1. for loop to display borrowed books
    report += "📚 Borrowed Books:\n";
    for (let i = 0; i < borrowedBooks.length; i++) {
      const book = borrowedBooks[i];

      // 6. continue to skip returned books
      if (book.returned) {
        report += `✅ Returned: ${book.title} (skipped)\n`;
        continue;
      }

      // 7. break if max books reached
      if (borrowedCount >= maxBooksAllowed) {
        report += `⚠️ Borrowing limit of ${maxBooksAllowed} reached. Stopping...\n`;
        break;
      }

      report += `📖 Book ${borrowedCount + 1}:\n`;

      // 4. for...in loop to display book details
      for (let key in book) {
        report += `   ${key}: ${book[key]}\n`;
      }

      // 2. while loop to count overdue days
      const today = new Date("2025-09-28");
      const due = new Date(book.dueDate);
      let overdueDays = 0;
      while (due < today) {
        overdueDays++;
        due.setDate(due.getDate() + 1);
      }
      report += `   📅 Overdue Days: ${overdueDays}\n`;

      // 3. do...while loop to show fine message
      let fine = overdueDays * 5;
      let printed = false;
      do {
        report += `   💸 Fine: ₹${fine} ${fine > 0 ? '' : '(No fine)'}\n`;
        printed = true;
      } while (!printed);

      borrowedCount++;
      report += "\n";
    }

    // 5. for...of loop to list categories
    report += "📂 Book Categories:\n";
    for (let category of categories) {
      report += `- ${category}\n`;
    }

    document.getElementById('report').innerText = report;
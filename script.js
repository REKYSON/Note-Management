document.addEventListener("DOMContentLoaded", () => {
    const addNoteButton = document.getElementById("addNoteButton");
    const noteContent = document.getElementById("noteContent");
    const container = document.querySelector(".container");

    // Create a section to display notes
    const notesList = document.createElement("div");
    notesList.classList.add("notes-list");
    container.appendChild(notesList);

    addNoteButton.addEventListener("click", () => {
        const content = noteContent.value.trim();
        if (content) {
            const note = document.createElement("div");
            note.classList.add("note");

            // Create a span to hold the note text
            const noteText = document.createElement("span");
            noteText.textContent = content;

            // Add edit button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.classList.add("edit-btn");
            editBtn.onclick = () => {
                const newContent = prompt("Edit your note:", noteText.textContent);
                if (newContent !== null && newContent.trim() !== "") {
                    noteText.textContent = newContent.trim();
                }
            };

            // Add delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");
            deleteBtn.onclick = () => note.remove();

            // Append everything
            note.appendChild(noteText);
            note.appendChild(editBtn);
            note.appendChild(deleteBtn);
            notesList.appendChild(note);

            noteContent.value = ""; // clear textarea
        } else {
            alert("Please enter a note before adding!");
        }
    });
});
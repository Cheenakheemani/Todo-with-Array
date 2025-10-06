var input = document.getElementById('input');
var showtodo = document.getElementById('showtodo');
var deleteall = document.getElementById('Deleteall');
var todolist = document.getElementById('todolist');
var deleteitems = document.getElementById('deleteitems');
var deletelist = document.getElementById('deletelist');

showtodo.style.display = 'none';
deleteall.style.display = 'none';
deleteitems.style.display = 'none';

var todo = [];
var deletearray = [];





function loginhandler() {
    todo.push(input.value);
    input.value = ""
    // console.log(todo);
    showtodo.style.display = 'block';
    deleteall.style.display = 'block';

}
function showtodohandler() {
    todolist.innerHTML = "";

    for (var i = 0; i < todo.length; i++) {
        var list = document.createElement('li');
        todolist.appendChild(list);
        list.innerHTML = todo[i];

        // edit button
        var editbutton = document.createElement('button');
        editbutton.setAttribute('class', 'Edit');
        editbutton.innerHTML = 'Edit';
        list.appendChild(editbutton);

        editbutton.addEventListener('click', function () {
            // 1. get current li text
            var oldText = list.firstChild.nodeValue;

            // 2. create input with old value
            var editInput = document.createElement('input');
            editInput.type = "text";
            editInput.value = oldText;
            list.insertBefore(editInput, editbutton);

            // 3. create save button
            var saveBtn = document.createElement('button');
            saveBtn.innerHTML = "Save";
            list.insertBefore(saveBtn, editbutton);

            // 4. save logic
            saveBtn.addEventListener('click', function () {
                if (editInput.value.trim() !== "") {
                    todo[i] = editInput.value;
                    list.firstChild.nodeValue = editInput.value;
                    // update li text
                }
                // clean up
                editInput.remove();
                saveBtn.remove();
            });
        });

        // delete button
        var deletebutton = document.createElement('button');
        list.appendChild(deletebutton);
        deletebutton.setAttribute('class', 'Delete')
        deletebutton.innerHTML = 'Delete';

        deletebutton.addEventListener('click', function () {
            var listItem = this.parentNode;
            var deletedText = listItem.firstChild.nodeValue;

            //  Find the current index of this item
            var deletedIndex = Array.prototype.indexOf.call(todolist.children, listItem);

            // Show delete section
            deleteitems.style.display = 'block';

            // Create deleted item in history list
            var deletedLi = document.createElement('li');
            deletedLi.innerHTML = deletedText;
            deletedLi.setAttribute('data-index', deletedIndex);
            deletelist.appendChild(deletedLi);

            // Add Update button
            var update = document.createElement('button');
            update.innerHTML = 'Update';
            deletedLi.appendChild(update);

            // Remove the todo from the main list
            listItem.remove();

            // --- Update button logic ---
            update.addEventListener('click', function () {
                var deletedIndex = parseInt(deletedLi.getAttribute('data-index'));
                var deletedText = deletedLi.firstChild.nodeValue;

                // Create restored list item
                var restoredLi = document.createElement('li');
                restoredLi.innerHTML = deletedText;

                // Add Edit button
                var editbutton = document.createElement('button');
                editbutton.setAttribute('class', 'Edit');
                editbutton.innerHTML = 'Edit';
                restoredLi.appendChild(editbutton);

                // Add Delete button
                var deletebutton = document.createElement('button');
                deletebutton.setAttribute('class', 'Delete');
                deletebutton.innerHTML = 'Delete';
                restoredLi.appendChild(deletebutton);

                // Reinsert in same position
                if (deletedIndex >= todolist.children.length) {
                    todolist.appendChild(restoredLi);
                } else {
                    todolist.insertBefore(restoredLi, todolist.children[deletedIndex]);
                }

                // Reattach same logic (so Edit/Delete work again)
                attachEditDelete(restoredLi);

                // Remove from deleted history
                deletedLi.remove();
                if (deletelist.children.length === 0) {
                    deleteitems.style.display = 'none';
                }
            });
        });





    }

}
 function attachEditDelete(list) {
    var editbutton = list.querySelector('.Edit');
    var deletebutton = list.querySelector('.Delete');

    // Edit logic
    editbutton.addEventListener('click', function () {
        var oldText = list.firstChild.nodeValue;
        var editInput = document.createElement('input');
        editInput.type = "text";
        editInput.value = oldText;
        list.insertBefore(editInput, editbutton);

        var saveBtn = document.createElement('button');
        saveBtn.innerHTML = "Save";
        list.insertBefore(saveBtn, editbutton);

        saveBtn.addEventListener('click', function () {
            if (editInput.value.trim() !== "") {
                list.firstChild.nodeValue = editInput.value;
            }
            editInput.remove();
            saveBtn.remove();
        });
    });

    // Delete logic (just call same delete event you replaced)
    deletebutton.addEventListener('click', function () {
        // Copy same delete code here if needed
    });
}


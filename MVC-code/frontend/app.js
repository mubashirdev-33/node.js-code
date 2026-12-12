
const limitSelect = document.getElementById("limit");
const pageSelect = document.getElementById("page");
const sortSelect = document.getElementById("sort");

const userTable = document.getElementById("userTable");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let currentPage = 1;

const fetchAllUsers = async () => {
    try {

        const limit = Number(limitSelect.value);
        const sort = Number(sortSelect.value);

        const response = await fetch(
            `http://localhost:3000/api/auth/users?limit=${limit}&page=${currentPage}&sort=${sort}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        const users = result.data;

        userTable.innerHTML = "";

        if (users.length === 0) {
            userTable.innerHTML = `
                <tr>
                    <td colspan="3" class="empty-message">
                        No users found
                    </td>
                </tr>
            `;
        }

        users.forEach((user, index) => {

            userTable.innerHTML += `
                <tr>
                    <td>${(currentPage - 1) * limit + index + 1}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                </tr>
            `;

        });

        pageInfo.innerText = `Page ${currentPage}`;

        pageSelect.value = currentPage;

        prevBtn.disabled = currentPage === 1;

        nextBtn.disabled = users.length < limit;

    } catch (error) {

        console.log(error.message);

        userTable.innerHTML = `
            <tr>
                <td colspan="3" class="empty-message">
                    ${error.message}
                </td>
            </tr>
        `;

    }
};

// LIMIT CHANGE
limitSelect.addEventListener("change", () => {
    currentPage = 1;
    fetchAllUsers();
});

// PAGE CHANGE
pageSelect.addEventListener("change", () => {
    currentPage = Number(pageSelect.value);
    fetchAllUsers();
});

// SORT CHANGE
sortSelect.addEventListener("change", () => {
    currentPage = 1;
    fetchAllUsers();
});

// PREVIOUS PAGE
prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {
        currentPage--;
        fetchAllUsers();
    }

});

// NEXT PAGE
nextBtn.addEventListener("click", () => {

    currentPage++;
    fetchAllUsers();

});

// INITIAL FETCH
fetchAllUsers();

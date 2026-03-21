const fetchFromAPI = async (includeHeader) => {
  const options = {
    method: "GET",
  };

  if (includeHeader) {
    options.headers = {
      "x-api-key": "reqres_eca21d1235084b978cd1918e72aa5a38",
    };
  }
  const response = await fetch("https://reqres.in/api/users?delay=1", options);

  if (!response.ok) {
    throw new Error("Something went wrong");
  }
  
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });


  const result = await response.json();

  if (!result.data || result.data.length === 0) {
    throw new Error("No users");
  }

  const fullName = result.data.map((user) => {
    return user.first_name + " " + user.last_name;
  });
  return fullName;
};

// --JSON+HTML--
const btnWithHeader = document.getElementById("fetch-with-header");
const btnWithoutHeader = document.getElementById("fetch-without-header");
const stateMessage = document.getElementById("status-message");
const usersList = document.getElementById("users-list");

// --FETCH WITH HEADER--
btnWithHeader.addEventListener("click", async () => {
  try {
    usersList.textContent = "";
    stateMessage.textContent = "Loading...";
    console.log("Fetching results...");
    const fullname = await fetchFromAPI(true);
    stateMessage.textContent = "";

    fullname.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      usersList.append(li);
    });
    console.log("Done");
  } catch (error) {
    stateMessage.textContent = "No Users";
  }
});

// --FETCH WITHOUT HEADER--
btnWithoutHeader.addEventListener("click", async () => {
  try {
    usersList.textContent = "";
    stateMessage.textContent = "Loading...";
    console.log("Fetching results...");
    const fullname = await fetchFromAPI(false);
    stateMessage.textContent = "";

    console.log("Done");
  } catch (error) {
    console.log(error);
    stateMessage.textContent = "No Users";
  }
});

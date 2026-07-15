const contactForm = document.querySelector("#contactForm");
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const successMessage = document.querySelector("#formSuccess");

const fields = {
  fullName: {
    input: document.querySelector("#fullName"),
    error: document.querySelector("#fullNameError"),
    message: "Full name is required."
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#emailError"),
    message: "Email address is required."
  },
  subject: {
    input: document.querySelector("#subject"),
    error: document.querySelector("#subjectError"),
    message: "Subject is required."
  },
  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#messageError"),
    message: "Message is required."
  }
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(field, message) {
  field.input.classList.add("field-error");
  field.input.setAttribute("aria-invalid", "true");
  field.error.textContent = message;
}

function clearError(field) {
  field.input.classList.remove("field-error");
  field.input.setAttribute("aria-invalid", "false");
  field.error.textContent = "";
}

function validateForm() {
  let isValid = true;

  Object.values(fields).forEach((field) => {
    const value = field.input.value.trim();
    clearError(field);

    if (!value) {
      setError(field, field.message);
      isValid = false;
    }
  });

  const emailValue = fields.email.input.value.trim();
  if (emailValue && !isValidEmail(emailValue)) {
    setError(fields.email, "Enter a valid email address.");
    isValid = false;
  }

  return isValid;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  if (!validateForm()) {
    return;
  }

  successMessage.textContent = "Your message has been submitted successfully.";
  contactForm.reset();
});

Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => {
    clearError(field);
    successMessage.textContent = "";
  });
});

function createTodoItem(taskText) {
  const item = document.createElement("li");
  const text = document.createElement("span");
  const removeButton = document.createElement("button");

  text.textContent = taskText;
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", `Remove ${taskText}`);

  removeButton.addEventListener("click", () => {
    item.remove();
  });

  item.append(text, removeButton);
  return item;
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = todoInput.value.trim();

  if (!taskText) {
    todoInput.focus();
    return;
  }

  todoList.append(createTodoItem(taskText));
  todoInput.value = "";
  todoInput.focus();
});

todoList.querySelector("button").addEventListener("click", (event) => {
  event.currentTarget.closest("li").remove();
});

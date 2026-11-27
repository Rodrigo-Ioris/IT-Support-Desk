
import { useState } from "react";

function TicketForm({ onAddTicket }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [requester, setRequester] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // Check if any field is empty
    if (
      !title.trim() ||
      !category ||
      !description.trim() ||
      !requester.trim()
    ) {
      setErrorMessage("Please complete all fields.");
      return;
    }

    const newTicket = {
      title: title.trim(),
      category,
      description: description.trim(),
      requester: requester.trim()
    };

    onAddTicket(newTicket);

    // Clear the form
    setTitle("");
    setCategory("");
    setDescription("");
    setRequester("");
    setErrorMessage("");
  }

  return (
    <section className="ticket-form">
      <h2>Create New Ticket</h2>

      <form onSubmit={handleSubmit}>
        <label>Ticket Title</label>
        <input
          type="text"
          placeholder="Enter problem title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select a category</option>
          <option value="Hardware">Hardware</option>
          <option value="Software">Software</option>
          <option value="Network">Network</option>
          <option value="Other">Other</option>
        </select>

        <label>Description</label>
        <textarea
          placeholder="Describe the problem"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label>Requester Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={requester}
          onChange={(e) => setRequester(e.target.value)}
          required
        />

        {errorMessage && (
          <p className="form-error">{errorMessage}</p>
        )}

        <button type="submit">
          Submit Ticket
        </button>
      </form>
    </section>
  );
}

export default TicketForm;

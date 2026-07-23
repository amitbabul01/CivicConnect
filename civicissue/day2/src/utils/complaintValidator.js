const validateComplaint = (data) => {
   if (!data) {
    throw new Error("Request body missing");
  }
  const { title, description, category, location } = data;

  if (!title || title.trim().length < 5) {
    throw new Error("Title must be at least 5 characters");
  }

  if (!description || description.trim().length < 10) {
    throw new Error("Description must be at least 10 characters");
  }

  if (!category) {
    throw new Error("Category is required");
  }

  if (
    !location ||
    !location.state ||
    !location.city ||
    !location.area
  ) {
    throw new Error("Complete location is required");
  }

  return true;
};

module.exports = validateComplaint;

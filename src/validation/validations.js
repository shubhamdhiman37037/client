export const categoryFormValidations = {
  name: {
    pattern: /^[a-zA-Z][a-zA-Z0-9 ]*$/,
    errorMessage: {
      patternMsg: "Invalid Category name",
    },
  },
  image: {},
};

export const featureFormValidations = {
  name: {
    pattern: /^[a-zA-Z][a-zA-Z0-9 ]*$/,
    errorMessage: {
      patternMsg: "Invalid Amenity name",
    },
  },
  image: {},
};

export const preferenceFormValidations = {
  name: {
    pattern: /^[a-zA-Z][a-zA-Z0-9 ]*$/,
    errorMessage: {
      patternMsg: "Invalid Preference name",
    },
  },
  image: {},
};

export const blogFormValidations = {
  title: {
    pattern: /^[a-zA-Z][a-zA-Z0-9 ]*$/,
    errorMessage: {
      patternMsg: "Invalid Blog Title",
    },
  },
  image: {},
  content: {
    pattern: /^[a-zA-Z][a-zA-Z0-9 ]*$/,
    errorMessage: {
      patternMsg: "Invalid Blog Content",
    },
  },
};


export const leaseFormValidations = {
  name: {
    pattern: /^[a-zA-Z][a-zA-Z0-9 ]*$/,
    errorMessage: {
      patternMsg: "Invalid Lease name",
    },
  },
};

export const faqFormValidations = {
  question: {
    required: true,
    minLength: 10,
    maxLength: 500,
    errorMessage: {
      requiredMsg: "Question is required",
      minLengthMsg: "Question must be at least 10 characters",
      maxLengthMsg: "Question cannot exceed 500 characters",
      patternMsg: "Question contains invalid characters"
    }
  },
  answer: {
    required: true,
    minLength: 10,
    errorMessage: {
      requiredMsg: "Answer is required",
      minLengthMsg: "Answer must be at least 10 characters"
    }
  }
};
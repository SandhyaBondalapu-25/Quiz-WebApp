import type { Question } from './types';

export const questions: Question[] = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
    category: "HTML Basics",
    explanation: "HTML is the standard markup language for creating Web pages. It structures content using a system of tags and attributes."
  },
  {
    id: 2,
    question: "Which element is used to specify a paragraph?",
    options: ["<p>", "<para>", "<pg>", "<paragraph>"],
    correctAnswer: "<p>",
    category: "HTML Basics",
    explanation: "The <p> tag defines a paragraph. Browsers automatically add some space (a margin) before and after each <p> element."
  },
  {
    id: 3,
    question: "Which element is a container for metadata and is placed between the <html> tag and the <body> tag?",
    options: ["<meta>", "<body>", "<head>", "<header>"],
    correctAnswer: "<head>",
    category: "Structure & Document",
    explanation: "The <head> element contains machine-readable information (metadata) about the document, like its title, scripts, and style sheets."
  },
  {
    id: 4,
    question: "Which element is used to define the title of a document?",
    options: ["<head>", "<meta>", "<title>", "<h1>"],
    correctAnswer: "<title>",
    category: "Structure & Document",
    explanation: "The <title> tag defines the title of the document, which is shown in the browser's title bar or in the page's tab."
  },
  {
    id: 5,
    question: "Which element defines the document's body?",
    options: ["<main>", "<section>", "<body>", "<content>"],
    correctAnswer: "<body>",
    category: "Structure & Document",
    explanation: "The <body> tag defines the document's body. It contains all the contents of an HTML document, such as headings, paragraphs, images, etc."
  },
  {
    id: 6,
    question: "Which element is used for the most important heading?",
    options: ["<h6>", "<h1>", "<head>", "<heading>"],
    correctAnswer: "<h1>",
    category: "HTML Basics",
    explanation: "Heading elements are defined with <h1> to <h6> tags, with <h1> being the most important and <h6> being the least important."
  },
  {
    id: 7,
    question: "How can you make a numbered list?",
    options: ["<ol>", "<ul>", "<dl>", "<list>"],
    correctAnswer: "<ol>",
    category: "HTML Basics",
    explanation: "The <ol> tag defines an ordered list, which is a numbered list. List items are defined with the <li> tag."
  },
  {
    id: 8,
    question: "How can you make a bulleted list?",
    options: ["<ol>", "<ul>", "<dl>", "<list>"],
    correctAnswer: "<ul>",
    category: "HTML Basics",
    explanation: "The <ul> tag defines an unordered list, which is a bulleted list. List items are defined with the <li> tag."
  },
  {
    id: 9,
    question: "Which element is used to create a hyperlink?",
    options: ["<link>", "<href>", "<a>", "<hyperlink>"],
    correctAnswer: "<a>",
    category: "Media & Attributes",
    explanation: "The <a> tag, or anchor tag, is used to create hyperlinks. The link's destination is specified in the href attribute."
  },
  {
    id: 10,
    question: "Which attribute specifies the URL of the page the link goes to?",
    options: ["src", "link", "url", "href"],
    correctAnswer: "href",
    category: "Media & Attributes",
    explanation: "The `href` attribute in an `<a>` tag specifies the URL of the page the link goes to. It stands for 'hypertext reference'."
  },
  {
    id: 11,
    question: "Which element is used to display an image?",
    options: ["<img>", "<image>", "<pic>", "<picture>"],
    correctAnswer: "<img>",
    category: "Media & Attributes",
    explanation: "The <img> tag is used to embed an image in an HTML page. It is an empty tag, meaning it contains attributes only."
  },
  {
    id: 12,
    question: "Which attribute specifies the path to the image to be displayed?",
    options: ["href", "path", "src", "url"],
    correctAnswer: "src",
    category: "Media & Attributes",
    explanation: "The `src` attribute in an `<img>` tag specifies the source (the URL or path) of the image to be displayed."
  },
  {
    id: 13,
    question: "Which attribute provides alternative text for an image, if the image cannot be displayed?",
    options: ["alt", "title", "text", "description"],
    correctAnswer: "alt",
    category: "Media & Attributes",
    explanation: "The `alt` attribute provides alternative text for an image. It's important for accessibility and SEO."
  },
  {
    id: 14,
    question: "Which tag is used to define a table?",
    options: ["<tbl>", "<table>", "<thead>", "<tab>"],
    correctAnswer: "<table>",
    category: "Structure & Document",
    explanation: "The <table> tag defines an HTML table, which is used to display data in a tabular format."
  },
  {
    id: 15,
    question: "Which tag is used to define a table row?",
    options: ["<tr>", "<td>", "<th>", "<row>"],
    correctAnswer: "<tr>",
    category: "Structure & Document",
    explanation: "The <tr> tag stands for 'table row' and is used to group table cells (<td> and <th>) into a row."
  },
  {
    id: 16,
    question: "Which tag is used to define a table header cell?",
    options: ["<tr>", "<td>", "<th>", "<thead>"],
    correctAnswer: "<th>",
    category: "Structure & Document",
    explanation: "The <th> tag stands for 'table header' and defines a header cell in a table. The text in <th> elements are bold and centered by default."
  },
  {
    id: 17,
    question: "Which tag is used to define a standard data cell in a table?",
    options: ["<tr>", "<td>", "<th>", "<cell>"],
    correctAnswer: "<td>",
    category: "Structure & Document",
    explanation: "The <td> tag stands for 'table data' and defines a standard data cell in an HTML table."
  },
  {
    id: 18,
    question: "What is the correct HTML for creating a checkbox?",
    options: [
      "<checkbox>",
      '<input type="check">',
      '<input type="checkbox">',
      '<check>',
    ],
    correctAnswer: '<input type="checkbox">',
    category: "Forms & Input",
    explanation: "The <input type='checkbox'> is used to create a checkbox. Checkboxes allow a user to select zero or more options from a limited number of choices."
  },
  {
    id: 19,
    question: "What is the correct HTML for creating a text input field?",
    options: [
      '<input type="textfield">',
      '<input type="text">',
      '<textfield>',
      '<textinput>',
    ],
    correctAnswer: '<input type="text">',
    category: "Forms & Input",
    explanation: "The <input type='text'> defines a single-line text input field where a user can enter data."
  },
  {
    id: 20,
    question: "Which element is used to create a drop-down list?",
    options: ["<list>", "<select>", "<dropdown>", "<input type='list'>"],
    correctAnswer: "<select>",
    category: "Forms & Input",
    explanation: "The <select> element is used to create a drop-down list, also known as a combo box. The <option> tags inside the <select> element define the available options in the list."
  },
  {
    id: 21,
    question: "Which element is used to define a multi-line text input control?",
    options: ["<textarea>", "<text>", "<input type='textarea'>", "<multiline>"],
    correctAnswer: "<textarea>",
    category: "Forms & Input",
    explanation: "The <textarea> tag defines a multi-line text input control. It can hold an unlimited number of characters."
  },
  {
    id: 22,
    question: "What is the correct HTML for inserting a line break?",
    options: ["<br>", "<lb>", "<break>", "<newline>"],
    correctAnswer: "<br>",
    category: "HTML Basics",
    explanation: "The <br> tag inserts a single line break. It is an empty tag which means that it has no end tag."
  },
  {
    id: 23,
    question: "Which tag is used to make text bold?",
    options: ["<b>", "<strong>", "Both <b> and <strong>", "None of the above"],
    correctAnswer: "Both <b> and <strong>",
    category: "HTML Basics",
    explanation: "Both <b> and <strong> can make text bold. However, <strong> is a semantic tag that indicates the text has strong importance."
  },
  {
    id: 24,
    question: "Which tag is used to make text italic?",
    options: ["<i>", "<em>", "Both <i> and <em>", "None of the above"],
    correctAnswer: "Both <i> and <em>",
    category: "HTML Basics",
    explanation: "Both <i> and <em> can make text italic. However, <em> is a semantic tag that indicates the text has emphasis."
  },
  {
    id: 25,
    question: "Which element represents the main content of an HTML document?",
    options: ["<main>", "<content>", "<section>", "<body>"],
    correctAnswer: "<main>",
    category: "Semantic Tags",
    explanation: "The <main> tag specifies the main, dominant content of the <body> of a document. The content inside the <main> element should be unique to the document."
  },
  {
    id: 26,
    question: "Which DOCTYPE is correct for HTML5?",
    options: [
      '<!DOCTYPE html>',
      '<!DOCTYPE HTML5>',
      '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 5.0//EN">',
      '<!DOCTYPE html5>',
    ],
    correctAnswer: '<!DOCTYPE html>',
    category: "Structure & Document",
    explanation: "The <!DOCTYPE html> declaration is the very first thing in your HTML document. It tells the browser that the page is written in HTML5."
  },
  {
    id: 27,
    question: "Which element is a container for navigation links?",
    options: ["<nav>", "<navigate>", "<navigation>", "<navlinks>"],
    correctAnswer: "<nav>",
    category: "Semantic Tags",
    explanation: "The <nav> tag defines a set of navigation links. It is intended only for major blocks of navigation links."
  },
  {
    id: 28,
    question: "Which element represents a section of a document?",
    options: ["<section>", "<div>", "<article>", "<region>"],
    correctAnswer: "<section>",
    category: "Semantic Tags",
    explanation: "The <section> element defines a section in a document. A section is a thematic grouping of content, typically with a heading."
  },
  {
    id: 29,
    question: "Which element represents an independent, self-contained piece of content?",
    options: ["<section>", "<div>", "<article>", "<content>"],
    correctAnswer: "<article>",
    category: "Semantic Tags",
    explanation: "The <article> element specifies independent, self-contained content. An article should make sense on its own and it should be possible to distribute it independently from the rest of the site."
  },
  {
    id: 30,
    question: "Which element represents a header for a document or section?",
    options: ["<head>", "<top>", "<header>", "<h1>"],
    correctAnswer: "<header>",
    category: "Semantic Tags",
    explanation: "The <header> element represents a container for introductory content or a set of navigational links. A <header> element typically contains one or more heading elements (<h1> - <h6>)."
  },
  {
    id: 31,
    question: "Which element represents a footer for a document or section?",
    options: ["<bottom>", "<footer>", "<end>", "<foot>"],
    correctAnswer: "<footer>",
    category: "Semantic Tags",
    explanation: "The <footer> element defines a footer for a document or section. A footer typically contains authorship information, copyright information, contact information, etc."
  },
  {
    id: 32,
    question: "Which element is used to group related elements in a form?",
    options: ["<fieldset>", "<group>", "<formgroup>", "<section>"],
    correctAnswer: "<fieldset>",
    category: "Forms & Input",
    explanation: "The <fieldset> tag is used to group related elements in a form. It draws a box around the related elements."
  },
  {
    id: 33,
    question: "Which element provides a caption for a <fieldset> element?",
    options: ["<legend>", "<caption>", "<label>", "<title>"],
    correctAnswer: "<legend>",
    category: "Forms & Input",
    explanation: "The <legend> tag defines a caption for the <fieldset> element. It provides a title for the grouped form elements."
  },
  {
    id: 34,
    question: "Which element is used to embed a video?",
    options: ["<media>", "<movie>", "<video>", "<source>"],
    correctAnswer: "<video>",
    category: "Media & Attributes",
    explanation: "The <video> tag is used to embed video content in a document, such as a movie clip or other video streams."
  },
  {
    id: 35,
    question: "Which element is used to embed sound content?",
    options: ["<sound>", "<music>", "<mp3>", "<audio>"],
    correctAnswer: "<audio>",
    category: "Media & Attributes",
    explanation: "The <audio> tag is used to embed sound content in a document, such as music or other audio streams."
  },
  {
    id: 36,
    question: "The `target` attribute in an `<a>` tag specifies...",
    options: [
      "Where to open the linked document",
      "The character set of the linked document",
      "The style of the linked document",
      "The script to run when clicked",
    ],
    correctAnswer: "Where to open the linked document",
    category: "Media & Attributes",
    explanation: "The `target` attribute specifies where to open the linked document (e.g., in a new tab, the same frame, etc.)."
  },
  {
    id: 37,
    question: "Which `target` value opens the link in a new window or tab?",
    options: ["_self", "_blank", "_parent", "_top"],
    correctAnswer: "_blank",
    category: "Media & Attributes",
    explanation: "The `_blank` value for the `target` attribute opens the linked document in a new window or tab."
  },
  {
    id: 38,
    question: "Block-level elements start on a new line.",
    options: ["True", "False", "Depends on the element", "Only in HTML5"],
    correctAnswer: "True",
    category: "HTML Basics",
    explanation: "Block-level elements always start on a new line and take up the full width available. Examples include <div>, <p>, and <h1>."
  },
  {
    id: 39,
    question: "Inline elements do not start on a new line.",
    options: ["True", "False", "Depends on the element", "Only in HTML5"],
    correctAnswer: "True",
    category: "HTML Basics",
    explanation: "Inline elements do not start on a new line and only take up as much width as necessary. Examples include <span>, <a>, and <img>."
  },
  {
    id: 40,
    question: "Which of the following is an example of an inline element?",
    options: ["<div>", "<p>", "<span>", "<h1>"],
    correctAnswer: "<span>",
    category: "HTML Basics",
    explanation: "The <span> tag is an inline container used to mark up a part of a text, or a part of a document. It does not create a new line."
  },
  {
    id: 41,
    question: "Which of the following is an example of a block-level element?",
    options: ["<a>", "<img>", "<span>", "<div>"],
    correctAnswer: "<div>",
    category: "HTML Basics",
    explanation: "The <div> tag is a block-level element that is often used as a container for other HTML elements. It always starts on a new line."
  },
  {
    id: 42,
    question: "What does the `class` attribute do?",
    options: [
      "Specifies one or more class names for an element",
      "Specifies a unique id for an element",
      "Specifies an inline style for an element",
      "Specifies the language of the element's content",
    ],
    correctAnswer: "Specifies one or more class names for an element",
    category: "Media & Attributes",
    explanation: "The `class` attribute is used to specify one or more class names for an HTML element. It is often used to point to a class in a style sheet."
  },
  {
    id: 43,
    question: "What does the `id` attribute do?",
    options: [
      "Specifies one or more class names for an element",
      "Specifies a unique id for an element",
      "Specifies an inline style for an element",
      "Specifies the language of the element's content",
    ],
    correctAnswer: "Specifies a unique id for an element",
    category: "Media & Attributes",
    explanation: "The `id` attribute specifies a unique id for an HTML element. The value of the id must be unique within the HTML document."
  },
  {
    id: 44,
    question: "What is the correct way to write an HTML comment?",
    options: [
      "// This is a comment",
      "<!-- This is a comment -->",
      "/* This is a comment */",
      "# This is a comment",
    ],
    correctAnswer: "<!-- This is a comment -->",
    category: "HTML Basics",
    explanation: "HTML comments start with <!-- and end with -->. They are not displayed by the browser, but they can help document your HTML source code."
  },
  {
    id: 45,
    question: "Which tag is used to specify the character encoding for the HTML document?",
    options: [
      '<meta charset="UTF-8">',
      '<charset="UTF-8">',
      '<encoding="UTF-8">',
      '<meta encoding="UTF-8">',
    ],
    correctAnswer: '<meta charset="UTF-8">',
    category: "Structure & Document",
    explanation: "The <meta charset='UTF-8'> tag specifies the character encoding for the HTML document. UTF-8 is a common character encoding for web pages."
  },
  {
    id: 46,
    question: "The `<aside>` element defines content aside from the content it is placed in. It is often used for...",
    options: ["Main content", "Sidebars", "Headers", "Footers"],
    correctAnswer: "Sidebars",
    category: "Semantic Tags",
    explanation: "The <aside> content should be indirectly related to the surrounding content. It is often used for sidebars, pull quotes, or advertising."
  },
  {
    id: 47,
    question: "Which input type defines a button for submitting form data?",
    options: [
      '<input type="button">',
      '<input type="submit">',
      '<button type="submit">',
      'Both B and C',
    ],
    correctAnswer: 'Both B and C',
    category: "Forms & Input",
    explanation: "Both <input type='submit'> and <button type='submit'> create a button that submits the form data to a server."
  },
  {
    id: 48,
    question: "Which element is used to define a client-side script, such as JavaScript?",
    options: ["<script>", "<js>", "<javascript>", "<code>"],
    correctAnswer: "<script>",
    category: "Structure & Document",
    explanation: "The <script> tag is used to embed or refer to an executable script, most commonly JavaScript."
  },
  {
    id: 49,
    question: "Which attribute is used to specify that an input field must be filled out?",
    options: ["required", "validate", "placeholder", "mandatory"],
    correctAnswer: "required",
    category: "Forms & Input",
    explanation: "The `required` attribute is a boolean attribute. When present, it specifies that an input field must be filled out before submitting the form."
  },
  {
    id: 50,
    question: "What is the purpose of the `action` attribute in a `<form>` tag?",
    options: [
      "Specifies where to send the form-data when a form is submitted",
      "Specifies the HTTP method to use",
      "Specifies that the form should be validated on submission",
      "Specifies the name of the form",
    ],
    correctAnswer: "Specifies where to send the form-data when a form is submitted",
    category: "Forms & Input",
    explanation: "The `action` attribute specifies the URL of the server-side script that will process the form data when it is submitted."
  },
  {
    id: 51,
    question: "What is the purpose of the `method` attribute in a `<form>` tag?",
    options: [
      "Specifies where to send the form-data",
      "Specifies the HTTP method (GET or POST) to use when submitting",
      "Specifies the form's name",
      "Specifies how the form data should be encoded",
    ],
    correctAnswer: "Specifies the HTTP method (GET or POST) to use when submitting",
    category: "Forms & Input",
    explanation: "The `method` attribute specifies how to send form-data. GET appends the data to the URL, while POST sends it in the HTTP request body."
  },
  {
    id: 52,
    question: "What is the default value of the `method` attribute in a form?",
    options: ["POST", "GET", "PUT", "DELETE"],
    correctAnswer: "GET",
    category: "Forms & Input",
    explanation: "If the `method` attribute is not specified, the form data is sent using the GET method by default."
  },
  {
    id: 53,
    question: "Which element is used to embed another HTML document within the current document?",
    options: ["<frame>", "<iframe>", "<embed>", "<include>"],
    correctAnswer: "<iframe>",
    category: "Media & Attributes",
    explanation: "An <iframe> (inline frame) is used to embed another document within the current HTML document."
  },
  {
    id: 54,
    question: "In HTML, what is the correct way to add a background color?",
    options: [
      '<body bg="yellow">',
      '<body style="background-color:yellow;">',
      '<background>yellow</background>',
      'None of the above',
    ],
    correctAnswer: '<body style="background-color:yellow;">',
    category: "HTML Basics",
    explanation: "The correct way to set a background color is by using the CSS `background-color` property within a `style` attribute or an external stylesheet. The `bgcolor` attribute is deprecated."
  },
  {
    id: 55,
    question: "Which tag is a semantic replacement for `<b>`?",
    options: ["<bold>", "<strong>", "<em>", "<important>"],
    correctAnswer: "<strong>",
    category: "Semantic Tags",
    explanation: "The <strong> tag indicates that its contents have strong importance, seriousness, or urgency. While it renders as bold text by default, its primary purpose is semantic meaning."
  },
  {
    id: 56,
    question: "Which tag is a semantic replacement for `<i>`?",
    options: ["<italic>", "<em>", "<strong>", "<emphasize>"],
    correctAnswer: "<em>",
    category: "Semantic Tags",
    explanation: "The <em> tag marks text that has stress emphasis. While it renders as italicized text by default, its primary purpose is to indicate emphasis that changes the meaning of a sentence."
  },
  {
    id: 57,
    question: "What does the `<canvas>` element do?",
    options: [
      "It is used to draw graphics, on the fly, via scripting (usually JavaScript)",
      "It is a container for images",
      "It is used to display video",
      "It is a container for 3D objects",
    ],
    correctAnswer: "It is used to draw graphics, on the fly, via scripting (usually JavaScript)",
    category: "Media & Attributes",
    explanation: "The <canvas> element provides a space on a web page where you can draw 2D graphics using JavaScript."
  },
  {
    id: 58,
    question: "What does SVG stand for?",
    options: [
      "Scalable Vector Graphics",
      "Standard Vector Graphics",
      "Scripted Vector Graphics",
      "Styled Vector Graphics",
    ],
    correctAnswer: "Scalable Vector Graphics",
    category: "Media & Attributes",
    explanation: "SVG is an XML-based vector image format for two-dimensional graphics with support for interactivity and animation. SVG images can be scaled to any size without losing quality."
  },
  {
    id: 59,
    question: "Which attribute is used to define a tooltip for an element?",
    options: ["tooltip", "title", "alt", "description"],
    correctAnswer: "title",
    category: "Media & Attributes",
    explanation: "The `title` attribute specifies extra information about an element. The information is most often shown as a tooltip text when the mouse moves over the element."
  },
  {
    id: 60,
    question: "Which element represents the result of a calculation?",
    options: ["<result>", "<calc>", "<output>", "<answer>"],
    correctAnswer: "<output>",
    category: "Forms & Input",
    explanation: "The <output> tag is used to represent the result of a calculation (like one performed by a script)."
  },
  {
    id: 61,
    question: "Which element is used to specify a 'dead' link?",
    options: ['<a href="#">', '<a href="void">', '<a href="null">', '<a>'],
    correctAnswer: '<a href="#">',
    category: "Media & Attributes",
    explanation: "A link with `href='#'` is often used as a placeholder URL for links that will be handled by JavaScript. It links to the top of the current page."
  },
  {
    id: 62,
    question: "Which element is used to define a thematic break in an HTML page, such as a topic shift?",
    options: ["<hr>", "<break>", "<line>", "<separator>"],
    correctAnswer: "<hr>",
    category: "HTML Basics",
    explanation: "The <hr> tag represents a thematic break between paragraph-level elements. It is typically displayed as a horizontal rule."
  },
  {
    id: 63,
    question: "Which input type is used for email addresses?",
    options: ['<input type="email">', '<input type="mail">', '<input type="e-mail">', 'None of the above'],
    correctAnswer: '<input type="email">',
    category: "Forms & Input",
    explanation: "The `<input type='email'>` is used for input fields that should contain an e-mail address. Depending on browser support, the e-mail address can be automatically validated when submitted."
  },
  {
    id: 64,
    question: "The `<label>` element is used to...",
    options: [
      "Define a label for an <input> element",
      "Define a title for a section",
      "Define a class name",
      "Define a form caption",
    ],
    correctAnswer: "Define a label for an <input> element",
    category: "Forms & Input",
    explanation: "The <label> tag defines a label for several form elements. This is important for usability and accessibility, as it allows screen readers to read out the label when the user focuses on the input element."
  },
  {
    id: 65,
    question: "What is the purpose of the `for` attribute in a `<label>` element?",
    options: [
      "It specifies which form the label belongs to",
      "It binds the label to an input element with a matching id",
      "It is a loop construct",
      "It defines the label's position",
    ],
    correctAnswer: "It binds the label to an input element with a matching id",
    category: "Forms & Input",
    explanation: "The `for` attribute of the <label> tag should be equal to the `id` of the related element to bind them together. This provides a larger clickable area for the input."
  },
  {
    id: 66,
    question: "Which element represents a definition list?",
    options: ["<list>", "<ul>", "<ol>", "<dl>"],
    correctAnswer: "<dl>",
    category: "Structure & Document",
    explanation: "The <dl> tag defines a description list. The <dl> tag is used in conjunction with <dt> (defines terms/names) and <dd> (describes each term/name)."
  },
  {
    id: 67,
    question: "In a definition list, `<dt>` stands for...",
    options: ["Definition Term", "Data Term", "Detail Term", "Document Term"],
    correctAnswer: "Definition Term",
    category: "Structure & Document",
    explanation: "The <dt> tag defines a term (a name) in a description list. It is used inside a <dl> element."
  },
  {
    id: 68,
    question: "In a definition list, `<dd>` stands for...",
    options: ["Definition Description", "Data Definition", "Detail Description", "Document Description"],
    correctAnswer: "Definition Description",
    category: "Structure & Document",
    explanation: "The <dd> tag is used to describe a term/name in a description list. It is used inside a <dl> element."
  },
  {
    id: 69,
    question: "Which attribute specifies the language of the element's content?",
    options: ["lang", "language", "lng", "xml:lang"],
    correctAnswer: "lang",
    category: "Media & Attributes",
    explanation: "The `lang` global attribute helps define the language of an element: the language that non-editable elements are in, or the language that editable elements should be written in."
  },
  {
    id: 70,
    question: "What is a data attribute?",
    options: [
      "An attribute used to store custom data private to the page or application",
      "An attribute that defines the type of data in a column",
      "An attribute that holds form data",
      "An attribute used for data binding in frameworks",
    ],
    correctAnswer: "An attribute used to store custom data private to the page or application",
    category: "Media & Attributes",
    explanation: "Data attributes allow us to store extra information on standard, semantic HTML elements without other hacks such as non-standard attributes, extra properties on DOM, or Node.dataset."
  },
  {
    id: 71,
    question: "How do you write a data attribute?",
    options: [
      "data-yourname='value'",
      "dataset-yourname='value'",
      "yourname-data='value'",
      "d-yourname='value'",
    ],
    correctAnswer: "data-yourname='value'",
    category: "Media & Attributes",
    explanation: "A custom data attribute name must start with `data-` and must contain only letters, numbers, and the characters dash (-), dot (.), colon (:), or underscore (_)."
  },
  {
    id: 72,
    question: "Which tag is used for marking up a short quotation?",
    options: ["<quote>", "<blockquote>", "<q>", "<quotation>"],
    correctAnswer: "<q>",
    category: "HTML Basics",
    explanation: "The <q> tag defines a short quotation. Browsers normally insert quotation marks around the quotation."
  },
  {
    id: 73,
    question: "Which tag is used for marking up a longer quotation that is set off from the main text?",
    options: ["<quote>", "<blockquote>", "<q>", "<longquote>"],
    correctAnswer: "<blockquote>",
    category: "HTML Basics",
    explanation: "The <blockquote> element defines a section that is quoted from another source. Browsers usually indent <blockquote> elements."
  },
  {
    id: 74,
    question: "The `<time>` element represents...",
    options: [
      "A specific period in time",
      "A timer",
      "A clock",
      "A timestamp for a script",
    ],
    correctAnswer: "A specific period in time",
    category: "Semantic Tags",
    explanation: "The <time> tag defines a specific time (or datetime). The `datetime` attribute of this element is used to translate the time into a machine-readable format."
  },
  {
    id: 75,
    question: "Which of these is NOT a valid HTML5 semantic element?",
    options: ["<article>", "<header>", "<footer>", "<centered>"],
    correctAnswer: "<centered>",
    category: "Semantic Tags",
    explanation: "While HTML has many semantic elements like <article>, <header>, and <footer>, there is no <centered> tag. Centering content should be done using CSS."
  },
  {
    id: 76,
    question: "Which attribute specifies the relationship between the current document and the linked document?",
    options: ["rel", "href", "type", "link"],
    correctAnswer: "rel",
    category: "Media & Attributes",
    explanation: "The `rel` attribute, used in <link> and <a> tags, specifies the relationship between the current document and the linked document."
  },
  {
    id: 77,
    question: "When linking to a stylesheet, what is the correct `rel` value?",
    options: ['rel="style"', 'rel="css"', 'rel="stylesheet"', 'rel="text/css"'],
    correctAnswer: 'rel="stylesheet"',
    category: "Structure & Document",
    explanation: "To link an external stylesheet, the <link> tag is used with the attribute `rel='stylesheet'` to specify its relationship to the HTML document."
  },
  {
    id: 78,
    question: "Which input type defines a slider control?",
    options: ['<input type="slider">', '<input type="range">', '<input type="bar">', '<input type="progress">'],
    correctAnswer: '<input type="range">',
    category: "Forms & Input",
    explanation: "The `<input type='range'>` defines a control for entering a number whose exact value is not important (like a slider). "
  },
  {
    id: 79,
    question: "Which element represents a selectable part of a text which has been rendered in a different style?",
    options: ["<span>", "<mark>", "<highlight>", "<i>"],
    correctAnswer: "<mark>",
    category: "HTML Basics",
    explanation: "The <mark> tag defines text that should be marked or highlighted. It's often used to highlight parts of the text that are of special relevance in a particular context."
  },
  {
    id: 80,
    question: "Which element can be used to display a progress bar?",
    options: ["<progress>", "<bar>", "<loading>", "<status>"],
    correctAnswer: "<progress>",
    category: "Media & Attributes",
    explanation: "The <progress> element represents the completion progress of a task. It's typically displayed as a progress bar."
  },
  {
    id: 81,
    question: "What is the correct element for playing video files?",
    options: ["<movie>", "<media>", "<video>", "<mp4>"],
    correctAnswer: "<video>",
    category: "Media & Attributes",
    explanation: "The <video> tag is the standard HTML5 element for embedding and playing video files in a web page."
  },
  {
    id: 82,
    question: "In a video tag, what does the `controls` attribute do?",
    options: ["It starts the video automatically", "It loops the video", "It shows video controls, like play and pause", "It mutes the video"],
    correctAnswer: "It shows video controls, like play and pause",
    category: "Media & Attributes",
    explanation: "The `controls` attribute is a boolean attribute that, when present, specifies that video controls (like play, pause, volume) should be displayed."
  },
  {
    id: 83,
    question: "What does the `<details>` element create?",
    options: ["A section with extra details", "A modal dialog", "A disclosure widget in which information is visible only when the widget is toggled into an 'open' state", "A list of details"],
    correctAnswer: "A disclosure widget in which information is visible only when the widget is toggled into an 'open' state",
    category: "HTML Basics",
    explanation: "The <details> element creates a disclosure widget, often called a 'twistie', which the user can open and close to show or hide additional details."
  },
  {
    id: 84,
    question: "Which element is used inside `<details>` to provide a visible heading?",
    options: ["<summary>", "<heading>", "<title>", "<legend>"],
    correctAnswer: "<summary>",
    category: "HTML Basics",
    explanation: "The <summary> tag is used to specify a visible heading for the <details> element. The user can click on the summary to view/hide the details."
  },
  {
    id: 85,
    question: "Which attribute can be used with `<script>` to execute the script asynchronously?",
    options: ["async", "defer", "Both async and defer", "None of the above"],
    correctAnswer: "Both async and defer",
    category: "Structure & Document",
    explanation: "Both `async` and `defer` are boolean attributes used to control how an external script is loaded and executed. `async` executes as soon as possible, while `defer` waits until the document is parsed."
  },
  {
    id: 86,
    question: "What is the difference between `async` and `defer` attributes for a script?",
    options: [
      "async scripts execute as soon as they are downloaded, while defer scripts execute after the document has been parsed",
      "defer scripts execute as soon as they are downloaded, while async scripts execute after the document has been parsed",
      "There is no difference",
      "async is for external scripts, defer is for internal scripts",
    ],
    correctAnswer: "async scripts execute as soon as they are downloaded, while defer scripts execute after the document has been parsed",
    category: "Structure & Document",
    explanation: "`async` allows the script to be executed as soon as it's downloaded, without blocking the HTML parser. `defer` downloads the script during HTML parsing but waits to execute it until after the parser has completed."
  },
  {
    id: 87,
    question: "Which element is used to provide a machine-readable translation of its content's value?",
    options: ["<data>", "<value>", "<var>", "<meter>"],
    correctAnswer: "<data>",
    category: "Semantic Tags",
    explanation: "The <data> tag links a given piece of content with a machine-readable translation. For example, a product number could be linked to its value."
  },
  {
    id: 88,
    question: "Which HTML5 element is used to represent a scalar measurement within a known range?",
    options: ["<meter>", "<gauge>", "<range>", "<progress>"],
    correctAnswer: "<meter>",
    category: "Media & Attributes",
    explanation: "The <meter> element represents a scalar measurement within a known range, or a fractional value. This is also known as a gauge. Examples: disk usage, query result relevance, etc."
  },
  {
    id: 89,
    question: "What is the purpose of the `<picture>` element?",
    options: [
      "To provide different image sources for different display/device scenarios",
      "To create a frame for a picture",
      "A semantic tag for an image gallery",
      "To display a caption for an image",
    ],
    correctAnswer: "To provide different image sources for different display/device scenarios",
    category: "Media & Attributes",
    explanation: "The <picture> element allows you to display different pictures for different devices or screen sizes, providing more art direction control over images."
  },
  {
    id: 90,
    question: "Which element is used with `<picture>` to specify different image sources?",
    options: ["<img>", "<source>", "<option>", "<altimg>"],
    correctAnswer: "<source>",
    category: "Media & Attributes",
    explanation: "The <source> element is used inside a <picture> element to specify multiple image resources. The browser will choose the most suitable source according to the current viewport and device capabilities."
  },
  {
    id: 91,
    question: "What is the `colspan` attribute used for in a table?",
    options: ["To make a cell span multiple columns", "To specify the color of a column", "To collapse a column", "To add padding to a column"],
    correctAnswer: "To make a cell span multiple columns",
    category: "Structure & Document",
    explanation: "The `colspan` attribute on a <td> or <th> element specifies the number of columns a cell should span horizontally."
  },
  {
    id: 92,
    question: "What is the `rowspan` attribute used for in a table?",
    options: ["To make a cell span multiple rows", "To specify the height of a row", "To collapse a row", "To add a new row"],
    correctAnswer: "To make a cell span multiple rows",
    category: "Structure & Document",
    explanation: "The `rowspan` attribute on a <td> or <th> element specifies the number of rows a cell should span vertically."
  },
  {
    id: 93,
    question: "What is the correct tag to use for an abbreviation or an acronym?",
    options: ["<abbr>", "<acronym>", "<short>", "Both <abbr> and <acronym>"],
    correctAnswer: "<abbr>",
    category: "HTML Basics",
    explanation: "The <abbr> tag is used to define an abbreviation or an acronym. The `title` attribute can be used to show the full version when you mouse over the element. The <acronym> tag is obsolete in HTML5."
  },
  {
    id: 94,
    question: "The `contenteditable` attribute...",
    options: ["Specifies whether the element's content is editable or not", "Specifies the content of the element", "Is used to edit CSS content", "Is not a real HTML attribute"],
    correctAnswer: "Specifies whether the element's content is editable or not",
    category: "Media & Attributes",
    explanation: "The `contenteditable` global attribute is an enumerated attribute indicating if the element should be editable by the user. If so, the browser modifies its widget to allow editing."
  },
  {
    id: 95,
    question: "Which doctype is correct for HTML5?",
    options: ["<!DOCTYPE HTML5>", "<!DOCTYPE html>", "<!DOCTYPE html public>", "All of the above"],
    correctAnswer: "<!DOCTYPE html>",
    category: "Structure & Document",
    explanation: "The HTML5 doctype is simple and case-insensitive. `<!DOCTYPE html>` is the standard and correct way to declare an HTML5 document."
  },
  {
    id: 96,
    question: "What is the purpose of the `figure` element?",
    options: ["To contain an image", "To create a drawing with code", "To encapsulate media like an image, diagram, or code listing with a caption", "To specify a numerical figure"],
    correctAnswer: "To encapsulate media like an image, diagram, or code listing with a caption",
    category: "Semantic Tags",
    explanation: "The <figure> tag specifies self-contained content, like illustrations, diagrams, photos, code listings, etc. It can be associated with a caption using <figcaption>."
  },
  {
    id: 97,
    question: "What is the purpose of the `figcaption` element?",
    options: ["To add a caption to a `<figure>` element", "To add a caption to a `<table>` element", "To add a caption to a `<form>` element", "To specify a figure's dimensions"],
    correctAnswer: "To add a caption to a `<figure>` element",
    category: "Semantic Tags",
    explanation: "The <figcaption> tag defines a caption for a <figure> element. It can be placed as the first or last child of the <figure> block."
  },
  {
    id: 98,
    question: "How do you specify the character set for an HTML document?",
    options: ['<meta charset="UTF-8">', '<head charset="UTF-8">', '<charset="UTF-8">', '<html charset="UTF-8">'],
    correctAnswer: '<meta charset="UTF-8">',
    category: "Structure & Document",
    explanation: "To display an HTML page correctly, a web browser must know the character set used in the page. This is specified in the <meta> tag inside the <head> section."
  },
  {
    id: 99,
    question: "Which attribute specifies a short hint that describes the expected value of an input field?",
    options: ["hint", "placeholder", "suggestion", "value"],
    correctAnswer: "placeholder",
    category: "Forms & Input",
    explanation: "The `placeholder` attribute provides a hint to the user of what can be entered in the input field. It is displayed in the input field before the user enters a value."
  },
  {
    id: 100,
    question: "Which tag defines a division or a section in an HTML document, often used as a container for other HTML elements?",
    options: ["<span>", "<div>", "<section>", "<group>"],
    correctAnswer: "<div>",
    category: "HTML Basics",
    explanation: "The <div> tag is a generic container for flow content. It has no effect on the content or layout until styled using CSS. It's often used to group elements for styling purposes."
  },
];

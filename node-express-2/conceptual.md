### Conceptual Exercise

Answer the following questions below:

- What is a JWT?

A JWT (JSON Web Token) is a compact, URL-safe token format used to securely transmit information between parties. It consists of three parts separated by dots: a header (algorithm and token type), a payload (claims/data), and a signature. JWTs are commonly used for authentication and authorization in web applications.

- What is the signature portion of the JWT?  What does it do?

The signature portion of a JWT is created by taking the encoded header, encoded payload, a secret key, and the algorithm specified in the header, then signing them together. The signature ensures the token hasn't been tampered with and verifies that the token was issued by a trusted party who knows the secret key. When verifying a JWT, the server recalculates the signature and compares it to the one in the token.

- If a JWT is intercepted, can the attacker see what's inside the payload?

Yes, an attacker can see what's inside the payload if they intercept a JWT. The payload is base64url-encoded (not encrypted), so it can be easily decoded and read. However, without the secret key, they cannot modify the token or create a valid new token, as the signature would be invalid. This is why sensitive information should not be stored in the JWT payload, and HTTPS should be used to prevent interception.

- How can you implement authentication with a JWT?  Describe how it works at a high level.

1. User logs in with credentials (username/password)
2. Server validates credentials and creates a JWT containing user information (e.g., username, admin status)
3. Server signs the JWT with a secret key and sends it to the client
4. Client stores the JWT (typically in localStorage, sessionStorage, or a cookie)
5. Client includes the JWT in subsequent requests (usually in Authorization header or as a query/body parameter)
6. Server verifies the JWT signature on each protected request
7. If valid, server extracts user info from the payload and grants access
8. If invalid or expired, server denies access

- Compare and contrast unit, integration and end-to-end tests.

**Unit tests**: Test individual functions or components in isolation, typically with mocked dependencies. Fast, focused, and easy to debug. Example: testing a single function that calculates a total.

**Integration tests**: Test how multiple components work together, often with real dependencies (like databases). Slower than unit tests but verify component interactions. Example: testing a route handler that queries a database.

**End-to-end (E2E) tests**: Test the entire application flow from user perspective, simulating real user interactions. Slowest but most realistic. Example: testing a complete user registration and login flow through a browser.

- What is a mock? What are some things you would mock?

A mock is a fake implementation of a dependency used in testing to isolate the code being tested. Common things to mock include:
- External APIs (HTTP requests)
- Database calls
- File system operations
- Time/date functions
- Third-party services (payment processors, email services)
- Complex dependencies that are slow or have side effects

- What is continuous integration?

Continuous Integration (CI) is a development practice where code changes are automatically built, tested, and validated whenever they are committed to a shared repository. This helps catch bugs early, ensures code quality, and prevents integration issues. CI systems run automated tests, linters, and build processes on every push or pull request.

- What is an environment variable and what are they used for?

Environment variables are key-value pairs stored outside of the application code, typically in the operating system or deployment environment. They are used for:
- Storing sensitive information (API keys, database passwords, secrets)
- Configuring application behavior for different environments (development, test, production)
- Avoiding hardcoding values that change between deployments
- Keeping secrets out of version control

- What is TDD? What are some benefits and drawbacks?

TDD (Test-Driven Development) is a development methodology where you write tests before writing the implementation code. The cycle is: Red (write failing test) → Green (write minimal code to pass) → Refactor (improve code while keeping tests passing).

**Benefits**: Ensures code is testable, helps clarify requirements, catches bugs early, provides documentation, encourages better design.

**Drawbacks**: Can slow initial development, requires discipline, may lead to over-testing, can be difficult for complex UI or exploratory work.

- What is the value of using JSONSchema for validation?

JSONSchema provides a standardized way to define and validate the structure of JSON data. Benefits include:
- Automatic validation of request/response data
- Clear documentation of expected data formats
- Type checking and constraint validation
- Reusable validation rules
- Better error messages for invalid data
- Can generate client-side validation code

- What are some ways to decide which code to test?

- Test critical business logic and core functionality
- Test code paths that handle errors and edge cases
- Test user-facing features and API endpoints
- Test code with complex logic or calculations
- Test security-sensitive code (authentication, authorization)
- Test code that integrates with external systems
- Focus on code that changes frequently
- Consider risk: test code that would cause significant problems if broken
- Use code coverage as a guide, but not the only metric

- What does `RETURNING` do in SQL? When would you use it?

`RETURNING` is a SQL clause (supported in PostgreSQL and some other databases) that returns the rows affected by an INSERT, UPDATE, or DELETE statement. It's useful when you need the data after modification, such as:
- Getting the auto-generated ID after an INSERT
- Retrieving updated values (especially if triggers modify them)
- Confirming what was deleted
- Avoiding an extra SELECT query after modification

- What are some differences between Web Sockets and HTTP?

**HTTP**: Request-response protocol, stateless, one-way communication (client requests, server responds), new connection for each request, higher overhead, works well for traditional web pages.

**WebSockets**: Full-duplex communication protocol, persistent connection, bidirectional (both client and server can initiate), lower overhead after initial handshake, real-time capabilities, better for chat, gaming, live updates, collaborative editing.

- Did you prefer using Flask over Express? Why or why not (there is no right
  answer here --- we want to see how you think about technology)?

I appreciate both frameworks for different reasons. Flask's simplicity and Python's readability make it great for rapid prototyping and data-heavy applications. Express offers excellent middleware ecosystem and aligns well with JavaScript's ubiquity in web development. The choice depends on the project: Flask for Python-centric teams or data science integrations, Express for full-stack JavaScript applications or when leveraging the Node.js ecosystem. Both are excellent tools that prioritize developer experience and flexibility.

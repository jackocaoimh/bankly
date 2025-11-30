** Document your bugs here **

- BUG #1: auth.js uses jwt.decode() instead of jwt.verify(), which doesn't verify the token signature, allowing tampered tokens to be accepted

- BUG #2: routes/auth.js login route is missing await for User.authenticate(), which is an async function

- BUG #3: routes/users.js PATCH route has requireAdmin middleware, but should allow the user themselves OR admin. The middleware blocks non-admins before the check on line 72 can run.

- BUG #4: routes/users.js DELETE route is missing await for User.delete(), which is an async function

- BUG #5: models/user.js get() method is missing throw before ExpressError, so 404 errors are not actually thrown

- BUG #6: routes/users.js PATCH route doesn't validate that only allowed fields (first_name, last_name, phone, email) can be updated, allowing updates to restricted fields like username, password, or admin

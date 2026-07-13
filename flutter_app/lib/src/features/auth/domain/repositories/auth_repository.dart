abstract class AuthRepository {
  /// Attempts to login with email and password.
  /// Returns a [User] on success or throws a [Failure].
  Future<User> login({required String email, required String password});

  /// Registers a new user.
  Future<User> register({required String email, required String password, required String name});

  /// Logs the user out – clears stored tokens.
  Future<void> logout();

  /// Returns the currently authenticated user, if any.
  Future<User?> getCurrentUser();
}

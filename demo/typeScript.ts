'use strict';

// Using declare to avoid module import errors while still demonstrating syntax
declare namespace graph {
  export function setAccessToken(token: string): void;
  export function get(path: string, callback: (err: Error | null, results: any) => void): void;
}

interface FacebookUser {
  id: string;
  name: string;
  email?: string;
  first_name: string;
  last_name: string;
  gender?: string;
}

interface Request {
  user: any;
  [key: string]: any;
}

interface Response {
  render(view: string, options?: any): void;
  [key: string]: any;
}

type NextFunction = (err?: any) => void;

// TypeScript modern features

// Literal types
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type StatusCode = 200 | 201 | 400 | 401 | 403 | 404 | 500;

// Interface with optional and readonly properties
interface User {
  readonly id: number;
  name: string;
  email?: string;
  meta: Record<string, unknown>;
}

// Extending interfaces
interface AdminUser extends User {
  permissions: string[];
  role: 'admin' | 'super-admin';
}

// Utility types
type UserKeys = keyof User;
type Readonly<T> = { readonly [P in keyof T]: T[P] };
type Optional<T> = { [P in keyof T]?: T[P] };

// Type aliases with union and intersection types
type Primitive = string | number | boolean | undefined | null;
type JsonValue = Primitive | JsonObject | JsonArray;
type JsonObject = { [key: string]: JsonValue };
type JsonArray = JsonValue[];

// Mapped and conditional types
type NonNullableFields<T> = {
  [P in keyof T]: NonNullable<T[P]>
};

type UserResponse = NonNullableFields<User>;
type PartialUser = Partial<User>;

// Enums
enum Role {
  User = 'user',
  Moderator = 'moderator',
  Admin = 'admin',
}

// Generic interfaces
interface ApiResponse<T> {
  data: T;
  status: StatusCode;
  metadata: {
    timestamp: number;
    page?: number;
    totalPages?: number;
  };
}

// Function type with generics
type ApiHandler<T, R> = (params: T) => Promise<ApiResponse<R>>;


// Standard class definition with modern TypeScript features
class ApiController {
  // Tuples
  private credentials: [string, string, number] = ['user', 'pass', 42];
  
    /**
   * GET /api
   * List of API examples.
   */
  getApi(req: Request, res: Response): void {
    res.render('api/index', {
      title: 'API Examples'
    });
  }
  
  // Method with type predicates for narrowing types
  isUser(obj: unknown): obj is User {
    return typeof obj === 'object' && obj !== null && 'id' in obj && 'name' in obj;
  }
  
  // Function with default parameters and return type
  formatUser(user: User, includeEmail = false): string {
    return includeEmail && user.email
      ? `${user.name} (${user.email})`
      : user.name;
  }
}

// Template literal types example - moved outside class
type RouteParam<T extends string> = `/${T}`;
type UserRoute = RouteParam<'users'> | RouteParam<'user/:id'>;

// Async functions with TypeScript
async function fetchUserData<T extends User>(userId: number): Promise<ApiResponse<T>> {
  try {
    // Simulated fetch call to avoid DOM errors
    // const response = await fetch(`/api/users/${userId}`);
    const response = { ok: true, json: async () => ({ id: userId, name: 'Test User' }) as any };
    
    if (!response.ok) throw new Error(`HTTP error! status: 404`);
    const data = await response.json();
    return {
      data,
      status: 200,
      metadata: { timestamp: Date.now() }
    };
  } catch (error) {
    // Type narrowing with instanceof
    if (error instanceof Error) {
      console.error(`Error fetching user: ${error.message}`);
    }
    throw error;
  }
}

/**
 * GET /api/facebook
 * Facebook API example with modern TypeScript patterns.
 */
export const getFacebook = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Type assertion with as
    const user = req.user as { tokens: Array<{ kind: string, accessToken: string }>, facebook: string };
    
    // Nullish coalescing and optional chaining
    const token = user.tokens.find((token) => token.kind === 'facebook') ?? { accessToken: '' };
    
    // Template literal with expressions
    const fields = ['id', 'name', 'email', 'first_name', 'last_name', 'gender'];
    const scope = `${user?.facebook ?? 'me'}?fields=${fields.join(',')}`;
    
    // Using a new Promise for the graph API call to demonstrate Promise typing
    const getGraphData = (): Promise<FacebookUser> => {
      return new Promise((resolve, reject) => {
        graph.setAccessToken(token.accessToken);
        graph.get(scope, (err: Error | null, results: FacebookUser) => {
          if (err) return reject(err);
          resolve(results);
        });
      });
    };
    
    // Await the Promise
    const results = await getGraphData();
    
    // Destructuring with defaults
    const { name = 'Unknown', id = '0' } = results;
    
    // Spread operator with objects
    res.render('api/facebook', {
      title: 'Facebook API',
      profile: { ...results, lastAccessed: new Date() }
    });
  } catch (error) {
    next(error);
  }
};

// Namespace example
namespace Validation {
  export interface StringValidator {
    isValid(s: string): boolean;
  }
  
  export class EmailValidator implements StringValidator {
    isValid(email: string): boolean {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }
  }
}

// Using the namespace
const emailValidator = new Validation.EmailValidator();
const isValidEmail = emailValidator.isValid('test@example.com');

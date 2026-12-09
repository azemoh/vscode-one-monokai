# Frozen string literal comment (Ruby 2.3+)
# frozen_string_literal: true

# Module with prepend/extend pattern
module Assignee
  def self.prepended(base)
    base.extend(ClassMethods)
  end
  
  module ClassMethods
    def assignable?
      true
    end
  end
  
  def assigned?
    !!assigned_to
  end
  
  private
  
  # Ruby 3.0 endless method definition
  def generate_assignment_key = SecureRandom.hex(10)
end

# Class with keyword arguments, type checking and modern patterns
class User < ApplicationRecord
  prepend Assignee
  
  # Constants
  MAX_ACCOUNTS = 5
  VERSION = "1.0.0"
  
  # Hash transform methods (Ruby 2.5+)
  ROLES = { user: 0, admin: 1, superadmin: 2 }.transform_keys(&:to_s)
  
  # Ruby 3.0+ hash shorthand syntax
  attr_accessor :name, :email, :profile
  
  # Method with keyword arguments and default values
  def initialize(name:, email: nil, role: :user)
    @name = name
    @email = email
    @role = role
    @profile = {}
  end
  
  # Class method using modern Ruby syntax
  class << self
    def active
      where(deleted_at: nil)
    end
    
    def in_active
      where.not(deleted_at: nil)
    end
    
    # Ruby 2.7+ argument forwarding
    def create_with_profile(name, **options, &block)
      new(name:, **options).tap do |user|
        block.call(user) if block
      end
    end
  end
  
  # Method using safe navigation operator (Ruby 2.3+)
  def full_name
    middle = profile&.dig(:middle_name) || ''
    [name, middle, profile&.dig(:last_name)].compact.join(' ')
  end
  
  # Ruby 2.7+ pattern matching method
  def process_role(value)
    case value
    in String => s if s.start_with?('admin')
      :admin
    in :admin | :superadmin
      value
    in { role: r }
      r
    else
      :user
    end
  end
  
  # Ruby 2.7+ numbered block parameters
  def format_parts
    full_name.split.map { _1.capitalize }
  end
end

# Ruby 2.7+ beginless ranges
ALPHABET = ('A'..'Z').to_a
LAST_10_LETTERS = ALPHABET[..10]

# Ruby block with destructuring
[1, 2, 3].each_with_index do |num, idx|
  puts "#{idx}: #{num} => #{num * idx}"
end

# Ruby 2.6+ endless range
DIGITS = (0..)

# Ruby 3.0+ rightward assignment
max_value = if DIGITS.take(10).sum > 50
              100
            else
              50
            end

# Ruby 2.5+ yield_self for method chaining (vs Ruby 2.6+ then)
"example".yield_self { |s| s.upcase }.yield_self { |s| "#{s}!" }

# Ruby 3.0+ in pattern match expression
result = { name: "Ruby", version: "3.2.0", features: [:concurrency, :pattern_matching] }

if result in { name: "Ruby", version: /3\.\d+/, features: [*, :pattern_matching, *] }
  puts "Modern Ruby detected!"
end

# Ruby 3.0+ hash value omission
name = "World"
greeting = { name:, message: "Hello" }

# Ruby 2.3+ safe navigation operator and string interpolation with complex expressions
def greet(user, formal: false)
  honorific = formal ? "Dear #{user&.profile&.dig(:title) || 'Mr./Ms.'}" : "Hello"
  puts "#{honorific} #{user&.name}!"
end

# Ruby 3.1+ anonymous block arguments
[1, 2, 3].map do ||
  Time.now.to_i
end

# Ruby 3.1+ pattern matching against an array
array = [1, 2, 3, 4, 5]
case array
in [1, 2, 3, *rest]
  puts "Found 1,2,3 and #{rest}"
in [1, *, 5]
  puts "Found 1 and 5 with values between"
else
  puts "No match"
end

# Ruby 3.0+ endless method
def meaning_of_life = 42

# Multiline strings with interpolation
message = <<~HEREDOC
  This is a multiline string
  with #{meaning_of_life} as the answer.
  It supports indentation properly.
HEREDOC

# Regular expressions with named capture groups
valid_format = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/i
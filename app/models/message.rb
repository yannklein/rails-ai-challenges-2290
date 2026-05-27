class Message < ApplicationRecord
  belongs_to :chat

  MAX_USER_MESSAGE = 10

  validate :user_message_limit, if: -> { role == "user" }
  # JS version 
  # () => {
  #   return role === "user"
  # }

  private

  def user_message_limit
    # if there is more than 10 user messages in the chat
    if chat.messages.where(role: "user").count >= MAX_USER_MESSAGE
      errors.add(:content, "You can only send #{MAX_USER_MESSAGE} messages per chat!")
    end
  end
end

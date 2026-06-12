class HomeController < ApplicationController

  def index
    @lists = List.includes(:items)
  end

end
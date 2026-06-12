list1 = List.create!(
  title: "Conquérir le monde"
)

list2 = List.create!(
  title: "Apprendre Rails"
)

list3 = List.create!(
  title: "Startup"
)

[
  "Réfléchir",
  "Faire TS4A",
  "Coder"
].each do |task|

  list1.items.create!(
    title: task
  )

end

[
  "Models",
  "Controllers",
  "Views"
].each do |task|

  list2.items.create!(
    title: task
  )

end

[
  "Pitch",
  "MVP",
  "Levée de fonds"
].each do |task|

  list3.items.create!(
    title: task
  )

end
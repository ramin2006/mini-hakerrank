

window.login = async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
  } else {
    window.location.href = "feed.html";
  }
};
const { data, error } = await supabase
  .from('profiles')
  .insert([{ username: 'Rameen', email: 'rameen@email.com' }])

  .from('profiles')
  .select('*')

  .from('profiles')
  .update({ username: 'New Name' })
  .eq('id', user.id)

   .from('profiles')
  .delete()
  .eq('id', user.id)
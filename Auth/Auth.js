const authForm = document.querySelector('.Auth-Form');

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Grab data from your HTML IDs
    const email = document.getElementById('email').value;
    const password = document.getElementById('Password').value;
    const firstName = document.getElementById('fname').value;
    const lastName = document.getElementById('lname').value;
    const phone = document.getElementById('Number').value;

    // 2. Sign up the user in Supabase Auth
    const { data, error } = await _supabase.auth.signUp({
        email,
        password,
    });

    if (error) {
        alert("Auth Error: " + error.message);
        return;
    }

    // 3. If Auth is successful, insert the names into your 'profiles' table
    if (data.user) {
        const { error: profileError } = await _supabase
            .from('profiles')
            .insert([
                { 
                    id: data.user.id, // Links to the user we just created
                    first_name: firstName, 
                    last_name: lastName, 
                    phone_number: phone 
                }
            ]);

        if (profileError) {
            console.error("Profile Error:", profileError.message);
        } else {
            alert("Welcome to CORE! Please check your email to verify your account.");
        }
    }
});
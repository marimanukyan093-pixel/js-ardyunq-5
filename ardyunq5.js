$(document).ready(function() {

    $("#search").click(function() {

        let id = $("#userId").val();

        if (id < 1 || id > 10 || id === "") {
            $("#message").text("Մուտքագրեք 1-ից 10 թիվ։");
            return;
        }

        $("#message").text("Տվյալները բեռնվում են...");

        $.ajax({
            url: "https://jsonplaceholder.typicode.com/users/" + id,
            method: "GET",
            dataType: "json",

            success: function(user) {

                $("#message").text("");

                $("#result").html(
                    "<h3>" + user.name + "</h3>" +
                    "<p><b>Օգտանուն:</b> " + user.username + "</p>" +
                    "<p><b>Էլ․ փոստ:</b> " + user.email + "</p>" +
                    "<p><b>Հեռախոս:</b> " + user.phone + "</p>" +
                    "<p><b>Քաղաք:</b> " + user.address.city + "</p>" +
                    "<p><b>Ընկերություն:</b> " +
                    user.company.name + "</p>"
                );

                $("#result").stop(true, true)
                    .hide()
                    .fadeIn(800)
                    .animate({
                        padding: "25px"
                    }, 500);
            },

            error: function() {
                $("#message").text(
                    "Տվյալները ստանալ չհաջողվեց։"
                );
            }
        });
    });

    $("#clear").click(function() {

        $("#userId").val("");

        $("#result").fadeOut(500, function() {
            $(this).html("");
        });

        $("#message").text("");
    });

});
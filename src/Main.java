import java.io.FileWriter;
import java.io.IOException;
import java.util.List;

public class Main {
    public static void main(String[] args) {

        int rooms = 2;
        int branches = 3;
        int students = 36;

        List<String[][]> seating =
                SeatingGenerator.generateSeating(rooms, branches, students);

        try {
            FileWriter writer = new FileWriter("output/seating.html");

            writer.write("<html>");
            writer.write("<head>");
            writer.write("<title>Exam Hall Seating</title>");
            writer.write("</head>");
            writer.write("<body>");
            writer.write("<h1>Exam Hall Seating Arrangement</h1>");

            int roomNumber = 1;
            for (String[][] room : seating) {
                writer.write("<h2>Room " + roomNumber + "</h2>");
                writer.write("<table border='1' cellspacing='0' cellpadding='10'>");

                for (int i = 0; i < room.length; i++) {
                    writer.write("<tr>");
                    for (int j = 0; j < room[i].length; j++) {
                        String value = room[i][j] == null ? "" : room[i][j];
                        writer.write("<td>" + value + "</td>");
                    }
                    writer.write("</tr>");
                }

                writer.write("</table><br>");
                roomNumber++;
            }

            writer.write("</body>");
            writer.write("</html>");

            writer.close();

            System.out.println("HTML file generated successfully!");

        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}

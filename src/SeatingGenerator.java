import java.util.*;

public class SeatingGenerator {

    static final int ROWS = 5;
    static final int COLS = 6;

    public static List<String[][]> generateSeating(int rooms, int branches, int students) {

        List<String> branchList = new ArrayList<>();
        for (int i = 1; i <= branches; i++) {
            branchList.add("B" + i);
        }

        List<String[][]> allRooms = new ArrayList<>();

        int branchIndex = 0;
        int totalSeats = rooms * ROWS * COLS;
        students = Math.min(students, totalSeats);

        for (int r = 0; r < rooms; r++) {
            String[][] room = new String[ROWS][COLS];

            for (int i = 0; i < ROWS && students > 0; i++) {
                for (int j = 0; j < COLS && students > 0; j++) {

                    String currentBranch = branchList.get(branchIndex % branches);

                    if (j > 0 && room[i][j - 1] != null &&
                            room[i][j - 1].equals(currentBranch)) {

                        branchIndex++;
                        currentBranch = branchList.get(branchIndex % branches);
                    }

                    room[i][j] = currentBranch;
                    branchIndex++;
                    students--;
                }
            }
            allRooms.add(room);
        }
        return allRooms;
    }
}
